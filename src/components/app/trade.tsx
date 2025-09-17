"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Skeleton } from "./skeleton";
import Image from "next/image";

import { useTradeStore } from "@/store/use-trade-store";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import ArrowDownIcon from "~/arrowDown";
import CheckIcon from "~/check";
import DoubleArrowIcon from "~/doubleArrow";
import ItemBack from "~/itemBack";
import ItemBackSelected from "~/itemBackSelected";
import LogoIcon from "~/logo";
import SearchIcon from "~/search";
import SettingsIcon from "~/settings";
import SliderArrowIcon from "~/slider-arrow";
import SortPriceIcon from "~/sortPrice";
import SwapHorizIcon from "~/swapHoriz";
import TradeArrowIcon from "~/tradeArrow";
import UpdateIcon from "~/update";

export default function Trade() {
    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const [isTypesOpen, setIsTypesOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [selectedCategory1, setSelectedCategory1] = useState("");
    const [selectedCategory2, setSelectedCategory2] = useState("");
    const { selected, clearAll } = useTradeStore();

    const selectedArrayMy = selected.my;
    const selectedArrayRise = selected.rise;

    const totalPriceMy = selectedArrayMy.reduce((sum, item) => {
        const price = typeof item.price === "number" ? item.price : parseFloat(item.price);
        return sum + (isNaN(price) ? 0 : price);
    }, 0);
    const totalPriceRise = selectedArrayRise.reduce((sum, item) => {
        const price = typeof item.price === "number" ? item.price : parseFloat(item.price);
        return sum + (isNaN(price) ? 0 : price);
    }, 0);

    const handleTrade = async () => {
        if (selectedArrayMy.length === 0 || selectedArrayRise.length === 0) {
            handleErrorToast("Please select items to trade.");
            return;
        }

        try {
            const isOk = Math.random() > 0.75;
            if (!isOk) throw new Error("Trade failed on server");

            handleSuccessToast("Trade completed successfully!");

            clearAll();
        } catch (err) {
            handleErrorToast("Trade failed. Please try again later.");
            console.error(err);
        }
    };

    useEffect(() => {
        function handleResize() {
            setIsMobile(window.innerWidth <= 850);
        }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="container">
            <div className="tradeContainer">
                <div className="tradeFilterContainer">
                    <h3 className="tradeFilter">Filter</h3>
                    <FilterBlock
                        className="tradeTagsActiveCategoriesPc"
                        title="Categories"
                        options={categories}
                        isOpen={isCategoriesOpen}
                        setIsOpen={setIsCategoriesOpen}
                        selectedCategory={selectedCategory1}
                        setSelectedCategory={setSelectedCategory1}
                    />
                    <FilterBlock
                        className="tradeTagsActiveCategoriesPc"
                        title="Type"
                        options={types}
                        isOpen={isTypesOpen}
                        setIsOpen={setIsTypesOpen}
                        selectedCategory={selectedCategory2}
                        setSelectedCategory={setSelectedCategory2}
                    />
                </div>
                {isMobile ? <MobileTrade /> : ""}
                <div className="tradeInventories">
                    <Inventory title="YOUR" rise={false} />
                    <Inventory title="RISE" rise={true} />
                </div>
                <div className="tradeChoices">
                    <div
                        className={`tradeChoice ${selectedArrayMy.length > 0 ? "tradeChoiceActiveMy" : ""}`}
                    >
                        <div className="tradeArrow">
                            <TradeArrowIcon />
                        </div>
                        {selectedArrayMy.length === 0 && (
                            <div className="tradeChoiceContent">
                                <DoubleArrowIcon />
                                <span className="tradeChoiceContentHeader">CHOOSE YOUR SKINS</span>
                                <span className="tradeChoiceContentText">
                                    Add the items you want to send from ~ items
                                </span>
                            </div>
                        )}
                        {selectedArrayMy.length > 0 && (
                            <>
                                <div className="tradeOfferInfo">
                                    <span className="tradeOfferInfoHeader">YOU OFFER</span>
                                    <div className="tradeOfferInfoMini">
                                        <span className="tradeOfferInfoMiniPrice">
                                            ${totalPriceMy.toFixed(2)}
                                        </span>
                                        <span className="tradeOfferInfoMiniCount">
                                            {selectedArrayMy.length} items
                                        </span>
                                    </div>
                                </div>
                                <div className="tradeOfferItems">
                                    {selectedArrayMy.map((item) => (
                                        <Item key={item.id} {...item} side={"my"} />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    <div
                        className={`tradeChoice tradeChoiceRise ${selectedArrayRise.length > 0 ? "tradeChoiceActiveRise" : ""}`}
                    >
                        <div className="tradeArrow">
                            <TradeArrowIcon />
                        </div>
                        {selectedArrayRise.length === 0 && (
                            <div className="tradeChoiceContent">
                                <DoubleArrowIcon />
                                <span className="tradeChoiceContentHeader">CHOOSE BEST SKINS</span>
                                <span className="tradeChoiceContentText">
                                    Add the items you want to receive from 915 items
                                </span>
                            </div>
                        )}
                        {selectedArrayRise.length > 0 && (
                            <>
                                <div className="tradeOfferInfo">
                                    <span className="tradeOfferInfoHeader">YOU GET</span>
                                    <div className="tradeOfferInfoMini">
                                        <span className="tradeOfferInfoMiniPrice">
                                            ${totalPriceRise.toFixed(2)}
                                        </span>
                                        <span className="tradeOfferInfoMiniCount">
                                            {selectedArrayRise.length} items
                                        </span>
                                    </div>
                                </div>
                                <div className="tradeOfferItems">
                                    {selectedArrayRise.map((item) => (
                                        <Item key={item.id} {...item} side={"rise"} />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    <button
                        className={`tradeBtn ${
                            selectedArrayRise.length > 0 && selectedArrayMy.length > 0
                                ? "tradeBtnActive"
                                : ""
                        }`}
                        onClick={handleTrade}
                    >
                        <SwapHorizIcon
                            className={`tradeBtnIcon baseIconSize ${
                                selectedArrayRise.length > 0 && selectedArrayMy.length > 0
                                    ? "tradeBtnIconActive"
                                    : ""
                            }`}
                        />
                        <span>Trade</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

function MobileTrade() {
    const [activeBtn, setActiveBtn] = useState<string>("Your inventory");
    const buttons = ["Your inventory", "Rise inventory"];
    const { selected, clearAll } = useTradeStore();

    const selectedArrayMy = selected.my;
    const selectedArrayRise = selected.rise;

    const totalPriceMy = selectedArrayMy.reduce((sum, item) => {
        const price = typeof item.price === "number" ? item.price : parseFloat(item.price);
        return sum + (isNaN(price) ? 0 : price);
    }, 0);
    const totalPriceRise = selectedArrayRise.reduce((sum, item) => {
        const price = typeof item.price === "number" ? item.price : parseFloat(item.price);
        return sum + (isNaN(price) ? 0 : price);
    }, 0);
    const handleTrade = async () => {
        if (selectedArrayMy.length === 0 || selectedArrayRise.length === 0) {
            handleErrorToast("Please select items to trade.");
            return;
        }

        try {
            const isOk = Math.random() > 0.75;
            if (!isOk) throw new Error("Trade failed on server");

            handleSuccessToast("Trade completed successfully!");

            clearAll();
        } catch (err) {
            handleErrorToast("Trade failed. Please try again later.");
            console.error(err);
        }
    };

    return (
        <div className="tradeContainerMobile">
            <button
                className={`tradeOfferContainerMobile ${selectedArrayMy.length > 0 && selectedArrayRise.length > 0 ? "tradeOfferMobileGradientColor" : ""}`}
                onClick={handleTrade}
            >
                <div className="tradeOfferMobile">
                    <span
                        className={`tradeOfferInfoHeader ${selectedArrayMy.length > 0 ? "tradeOfferMobileWhiteColor" : ""}`}
                    >
                        YOU OFFER
                    </span>
                    <div className="tradeOfferMobileContent">
                        <span
                            className={`tradeOfferInfoMiniPrice ${selectedArrayMy.length > 0 ? "tradeOfferMobileWhiteColor" : ""}`}
                        >
                            ${totalPriceMy.toFixed(2)}
                        </span>
                        <span
                            className={`tradeOfferInfoMiniCount ${selectedArrayMy.length > 0 ? "tradeOfferMobileWhiteColor" : ""}`}
                        >
                            {selectedArrayMy.length} items
                        </span>
                    </div>
                </div>
                <SwapHorizIcon className="tradeIconMobile" />
                <div className="tradeOfferMobile">
                    <span
                        className={`tradeOfferInfoHeader ${selectedArrayRise.length > 0 ? "tradeOfferMobileWhiteColor" : ""}`}
                    >
                        YOU GET
                    </span>
                    <div className="tradeOfferMobileContent">
                        <span
                            className={`tradeOfferInfoMiniPrice ${selectedArrayRise.length > 0 ? "tradeOfferMobileWhiteColor" : ""}`}
                        >
                            ${totalPriceRise.toFixed(2)}
                        </span>
                        <span
                            className={`tradeOfferInfoMiniCount ${selectedArrayRise.length > 0 ? "tradeOfferMobileWhiteColor" : ""}`}
                        >
                            {selectedArrayRise.length} items
                        </span>
                    </div>
                </div>
            </button>
            <div className="tradePickContainerMobile">
                <div className="submissionBtns tradePickBtnsMobileContainer">
                    <div className="resultsSettingsType tradePickBtnsMobile">
                        {buttons.map((btn) => (
                            <button
                                key={btn}
                                className={`resultsSettingsTypeBtn tradePickBtnMobile ${activeBtn === btn ? "active" : ""}`}
                                onClick={() => setActiveBtn(btn)}
                            >
                                {btn}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="tradePickItemsMobile">
                    {activeBtn === "Your inventory" ? (
                        <>
                            {selectedArrayMy.length === 0 && (
                                <div className="tradeChoiceContent">
                                    <span className="tradeChoiceContentHeader">
                                        Choose your skins
                                    </span>
                                    <span className="tradeChoiceContentText">
                                        Add the items you want to send from ~ items
                                    </span>
                                </div>
                            )}
                            {selectedArrayMy.length > 0 && (
                                <>
                                    <div className="tradeOfferItems">
                                        {selectedArrayMy.map((item) => (
                                            <Item
                                                key={item.id}
                                                {...item}
                                                imgSize="tradeInventoryItemMobile"
                                                side={"my"}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    ) : (
                        <>
                            {selectedArrayRise.length === 0 && (
                                <div className="tradeChoiceContent">
                                    <span className="tradeChoiceContentHeader">
                                        CHOOSE BEST SKINS
                                    </span>
                                    <span className="tradeChoiceContentText">
                                        Add the items you want to receive from 915 items
                                    </span>
                                </div>
                            )}
                            {selectedArrayRise.length > 0 && (
                                <>
                                    <div className="tradeOfferItems">
                                        {selectedArrayRise.map((item) => (
                                            <Item
                                                key={item.id}
                                                {...item}
                                                imgSize="tradeInventoryItemMobile"
                                                side={"rise"}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    )}
                </div>
            </div>
            {activeBtn === "Your inventory" ? (
                <Inventory title="YOUR" rise={false} isMobile={true} />
            ) : (
                <Inventory title="RISE" rise={true} isMobile={true} />
            )}
        </div>
    );
}

function FilterBlock({
    className,
    title,
    options,
    isOpen,
    setIsOpen,
    selectedCategory,
    setSelectedCategory,
}: FilterBlockProps) {
    return (
        <div
            className={`filterTags tradeTags ${isOpen ? `filterTagsActive storeTagsActive ${className}` : ""}`}
            onClick={() => setIsOpen((p) => !p)}
        >
            <div className="filterMaterialContentContainer tradeMaterialContentContainer">
                <div className="filterMaterialContent">
                    <span className="filterName">{title}</span>
                </div>
                <div
                    style={{
                        transition: "0.3s",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transformOrigin: "50% 50%",
                    }}
                    className="baseIconSize"
                >
                    <ArrowDownIcon />
                </div>
            </div>
            <div className={`filterInputContainer ${isOpen ? "filterInputContainerActive" : ""}`}>
                <div className="tradeFilterCheckboxContainer">
                    {options.map((cat) => (
                        <label
                            key={cat}
                            className={`tradeFilterCheckbox ${
                                selectedCategory === cat ? "active" : ""
                            }`}
                        >
                            <input
                                type="radio"
                                name={title.toLowerCase()}
                                checked={selectedCategory === cat}
                                onChange={() => setSelectedCategory(cat)}
                                className="tradeFilterCheckboxInput"
                            />
                            <span className="tradeFilterCheckboxCustom storeFilterCheckboxCustom">
                                <CheckIcon />
                            </span>
                            <span className="tradeFilterCheckboxText">{cat}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}

function Inventory({ title, rise, isMobile }: InventoryProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    const [isCategoriesOpenMobile, setIsCategoriesOpenMobile] = useState(false);
    const [isTypesOpenMobile, setIsTypesOpenMobile] = useState(false);
    const [isSortByOpen, setIsSortByOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    const [selectedCategoryMobile1, setSelectedCategoryMobile1] = useState<string | null>(null);
    const [selectedCategoryMobile2, setSelectedCategoryMobile2] = useState<string | null>(null);
    const [selectedSortBy, setSelectedSortBy] = useState<string | null>(null);

    const filteredDataMy = useMemo(() => {
        return [...inventoryDataMy]
            .filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price));
    }, [inventoryDataMy, searchQuery, sortOrder]);
    const filteredDataRise = useMemo(() => {
        return [...inventoryDataRise]
            .filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price));
    }, [inventoryDataRise, searchQuery, sortOrder]);

    const searchInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`tradeInventoryContainer ${rise ? "tradeInventoryContainerRise" : ""}`}>
            <div className="tradeInventorySettings">
                <div className={`tradeInventoryInfo ${rise ? "tradeInventoryInfoRise" : ""}`}>
                    {rise ? (
                        <LogoIcon className="logoInventory" />
                    ) : (
                        <div className="tradeInventoryInfoImgContainer">
                            {loading ? (
                                <Skeleton className="tradeImgSkeleton" />
                            ) : (
                                <Image
                                    src={"/assets/img/base.png"}
                                    width={100}
                                    height={100}
                                    alt="user"
                                    className="tradeInventoryInfoImg"
                                />
                            )}
                        </div>
                    )}
                    <h2 className="tradeInventoryInfoHeader">{title} INVENTORY</h2>
                </div>

                <div className="tradeFiltersContainer">
                    {isMobile ? (
                        <button
                            className="resultsSettingsFavorite settingsBtnMobile"
                            onClick={() => setIsMobileFilterOpen(true)}
                        >
                            <SettingsIcon />
                        </button>
                    ) : (
                        ""
                    )}
                    <div
                        className={`resultsSearch ${isFocused ? "focused" : ""}`}
                        onClick={() => searchInputRef.current?.focus()}
                    >
                        <SearchIcon />
                        <input
                            ref={searchInputRef}
                            className="resultsSearchInput"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                        />
                        <button
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                setSearchQuery("");
                                searchInputRef.current?.blur();
                                setIsFocused(false);
                            }}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="8"
                                height="8"
                                viewBox="0 0 8 8"
                                fill="none"
                            >
                                <path
                                    d="M0.4697 0.4698C0.7443 0.1952 1.1791 0.1778 1.4736 0.4181L1.5303 0.4698L7.5303 6.4698L7.582 6.5265C7.8223 6.8211 7.8049 7.2558 7.5303 7.5304C7.2557 7.805 6.8209 7.8225 6.5264 7.5822L6.4697 7.5304L0.4697 1.5304L0.418 1.4738C0.1777 1.1792 0.1951 0.7444 0.4697 0.4698Z
                   M6.4697 0.4697C6.7626 0.1768 7.2374 0.1768 7.5303 0.4697C7.8232 0.7626 7.8232 1.2373 7.5303 1.5302L1.5303 7.5302C1.2374 7.8231 0.7626 7.8231 0.4697 7.5302C0.1768 7.2373 0.1768 6.7626 0.4697 6.4697L6.4697 0.4697Z"
                                    className={`resultSearchClear ${isFocused ? "active" : ""}`}
                                />
                            </svg>
                        </button>
                    </div>
                    {isMobile ? (
                        ""
                    ) : (
                        <div className="navWrapper tradeNavWrapper">
                            <button
                                className={`sortPriceBtn ${isOpen ? "sortPriceBtnActive" : ""}`}
                                onClick={() => setIsOpen(!isOpen)}
                            >
                                <div className="sortPriceBtnIcon">
                                    <SortPriceIcon />
                                </div>
                                <span className="sortPriceText">
                                    Price: {sortOrder === "asc" ? "min" : "max"}
                                </span>
                                <div
                                    style={{
                                        transition: "0.3s",
                                        width: "2rem",
                                        height: "2rem",
                                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                        transformOrigin: "50% 50%",
                                    }}
                                >
                                    <ArrowDownIcon />
                                </div>
                            </button>
                            {isOpen && (
                                <div className="navDropdown tradeDropdown">
                                    <button
                                        className="navDropdownBtn tradeDropdownBtn"
                                        onClick={() => {
                                            setSortOrder("desc");
                                            setIsOpen(false);
                                        }}
                                    >
                                        <div className="sortPriceBtnIcon">
                                            <SortPriceIcon />
                                        </div>
                                        <span className="sortPriceText">Price: max</span>
                                    </button>
                                    <button
                                        className="navDropdownBtn tradeDropdownBtn"
                                        onClick={() => {
                                            setSortOrder("asc");
                                            setIsOpen(false);
                                        }}
                                    >
                                        <div className="sortPriceBtnIcon sortPriceBtnIconReverse">
                                            <SortPriceIcon />
                                        </div>
                                        <span className="sortPriceText">Price: min</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    <button
                        className="inventoryUpdateBtn"
                        onClick={() => {
                            setSortOrder("desc");
                            setSearchQuery("");
                            if (searchInputRef.current) searchInputRef.current.value = "";
                        }}
                    >
                        <UpdateIcon />
                    </button>
                </div>
            </div>

            <div className="inventoryItems">
                {loading
                    ? Array.from({ length: 8 }).map((_, i) => (
                          <Skeleton key={i} className="tradeItemSkeleton" />
                      ))
                    : rise
                      ? filteredDataRise.map((item) => <Item key={item.id} {...item} side="rise" />)
                      : filteredDataMy.map((item) => <Item key={item.id} {...item} side="my" />)}
            </div>
            {isMobileFilterOpen ? (
                <div className="serverStoreFilter">
                    <div className="serverStoreFilterInventoryInfo">
                        <button
                            className="serverStoreBackBtn"
                            onClick={() => setIsMobileFilterOpen(false)}
                        >
                            <SliderArrowIcon className="serverStoreBackIcon" />
                        </button>
                        <h2 className="tradeInventoryInfoHeader serverStoreHeader">FILTER</h2>
                    </div>
                    <div className="tradeFilterContainer tradeFilterContainerMobile">
                        <FilterBlock
                            className="storeTagsActiveSortBy"
                            title="Sort By"
                            options={sortOptions}
                            isOpen={isSortByOpen}
                            setIsOpen={setIsSortByOpen}
                            selectedCategory={selectedSortBy}
                            setSelectedCategory={setSelectedSortBy}
                        />
                        <FilterBlock
                            className="tradeTagsActiveCategories"
                            title="Categories"
                            options={categories}
                            isOpen={isCategoriesOpenMobile}
                            setIsOpen={setIsCategoriesOpenMobile}
                            selectedCategory={selectedCategoryMobile1}
                            setSelectedCategory={setSelectedCategoryMobile1}
                        />
                        <FilterBlock
                            className="tradeTagsActiveCategories"
                            title="Type"
                            options={types}
                            isOpen={isTypesOpenMobile}
                            setIsOpen={setIsTypesOpenMobile}
                            selectedCategory={selectedCategoryMobile2}
                            setSelectedCategory={setSelectedCategoryMobile2}
                        />
                    </div>
                </div>
            ) : (
                ""
            )}
        </div>
    );
}

function Item({ side, id, imageSrc, price, name, color = "#00BC72", imgSize }: ItemWithSide) {
    const { selected, addSelected, removeSelected } = useTradeStore();

    const isSelected = selected[side]?.some((item) => item.id === id) ?? false;

    return (
        <div
            className={`inventoryItem ${isSelected ? "selected" : ""}`}
            onClick={() => {
                if (isSelected) removeSelected(side, id);
                else addSelected(side, { id, name, price, imageSrc, color });
            }}
        >
            {isSelected ? <ItemBackSelected /> : <ItemBack color={color} />}
            <Image
                src={imageSrc}
                width={200}
                height={200}
                className={`inventoryItemImg ${imgSize}`}
                alt={name}
            />
            <span className="inventoryItemPrice">
                {typeof price === "number" ? `$${price.toFixed(2)}` : price}
            </span>
            <span className="inventoryItemName">{name}</span>
        </div>
    );
}

interface FilterBlockProps {
    className?: string;
    title: string;
    options: string[];
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    selectedCategory: string | null;
    setSelectedCategory: (cat: string) => void;
}

interface InventoryProps {
    title: string;
    rise: boolean;
    isMobile?: boolean;
}

type ItemProps = {
    id: string;
    imageSrc: string;
    price: string | number;
    name: string;
    color?: string;
    imgSize?: string;
};

interface ItemWithSide extends ItemProps {
    side: "my" | "rise";
}

const categories = ["Weapon", "Misc", "Clothing", "Armor", "Resource"];
const types = ["Weapon", "Misc", "Clothing", "Armor", "Resource"];
const inventoryDataMy: {
    id: string;
    imageSrc: string;
    price: number;
    name: string;
    color?: string;
}[] = [
    { id: "1", imageSrc: "/assets/img/items/item-1.png", price: 23.45, name: "Jacket" },
    {
        id: "2",
        imageSrc: "/assets/img/items/item-2.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    { id: "3", imageSrc: "/assets/img/items/item-1.png", price: 3.45, name: "Lovesmith Pants" },
    { id: "4", imageSrc: "/assets/img/items/item-4.png", price: 23.45, name: "Lovesmith Pants" },
    { id: "5", imageSrc: "/assets/img/items/item-6.png", price: 63.45, name: "Lovesmith Pants" },
    { id: "6", imageSrc: "/assets/img/items/item-1.png", price: 83.45, name: "Lovesmith Pants" },
    {
        id: "7",
        imageSrc: "/assets/img/items/item-3.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    {
        id: "8",
        imageSrc: "/assets/img/items/item-5.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    { id: "9", imageSrc: "/assets/img/items/item-7.png", price: 41.11, name: "Backpack" },
    { id: "10", imageSrc: "/assets/img/items/item-3.png", price: 23.04, name: "Lovesmith Pants" },
    {
        id: "11",
        imageSrc: "/assets/img/items/item-1.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    {
        id: "12",
        imageSrc: "/assets/img/items/item-2.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    { id: "13", imageSrc: "/assets/img/items/item-1.png", price: 33.33, name: "Lovesmith Pants" },
    {
        id: "14",
        imageSrc: "/assets/img/items/item-4.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    {
        id: "15",
        imageSrc: "/assets/img/items/item-6.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
];
const inventoryDataRise: {
    id: string;
    imageSrc: string;
    price: number;
    name: string;
    color?: string;
}[] = [
    { id: "16", imageSrc: "/assets/img/items/item-1.png", price: 45.99, name: "Sneakers" },
    {
        id: "17",
        imageSrc: "/assets/img/items/item-2.png",
        price: 12.5,
        name: "Beanie",
        color: "#FF2C5E",
    },
    {
        id: "18",
        imageSrc: "/assets/img/items/item-3.png",
        price: 99.99,
        name: "Sunglasses",
        color: "#7EC9FF",
    },
    { id: "19", imageSrc: "/assets/img/items/item-4.png", price: 32.75, name: "Watch" },
    {
        id: "20",
        imageSrc: "/assets/img/items/item-5.png",
        price: 15.3,
        name: "Scarf",
        color: "#7EC9FF",
    },
    {
        id: "21",
        imageSrc: "/assets/img/items/item-6.png",
        price: 55.0,
        name: "Gloves",
        color: "#FF2C5E",
    },
    { id: "22", imageSrc: "/assets/img/items/item-7.png", price: 80.8, name: "Backpack" },
    { id: "23", imageSrc: "/assets/img/items/item-1.png", price: 22.22, name: "T-Shirt" },
    {
        id: "24",
        imageSrc: "/assets/img/items/item-2.png",
        price: 67.45,
        name: "Jeans",
        color: "#FF2C5E",
    },
    {
        id: "25",
        imageSrc: "/assets/img/items/item-3.png",
        price: 49.99,
        name: "Cap",
        color: "#7EC9FF",
    },
    { id: "26", imageSrc: "/assets/img/items/item-4.png", price: 120.0, name: "Jacket" },
    {
        id: "27",
        imageSrc: "/assets/img/items/item-5.png",
        price: 37.5,
        name: "Sneakers",
        color: "#7EC9FF",
    },
    {
        id: "28",
        imageSrc: "/assets/img/items/item-6.png",
        price: 18.9,
        name: "Socks",
        color: "#FF2C5E",
    },
    { id: "29", imageSrc: "/assets/img/items/item-7.png", price: 59.99, name: "Hoodie" },
    { id: "30", imageSrc: "/assets/img/items/item-1.png", price: 25.0, name: "Belt" },
];
const sortOptions = ["Price: max", "Price: min"];
