"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import ArrowDownIcon from "~/arrowDown";
import CheckIcon from "~/check";
import CloseIcon from "~/close";
import ItemBack from "~/itemBack";
import SearchIcon from "~/search";
import SettingsIcon from "~/settings";
import SliderArrowIcon from "~/slider-arrow";
import SortPriceIcon from "~/sortPrice";

export default function ServerStore() {
    const [buyPopupOpen, setBuyPopupOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<ItemProps | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

    const [isCategoriesOpenDesktop, setIsCategoriesOpenDesktop] = useState(false);
    const [isCategoriesOpenMobile, setIsCategoriesOpenMobile] = useState(false);
    const [isSortByOpen, setIsSortByOpen] = useState(false);

    const [selectedCategoryDesktop, setSelectedCategoryDesktop] = useState<string | null>(null);
    const [selectedCategoryMobile, setSelectedCategoryMobile] = useState<string | null>(null);
    const [selectedSortBy, setSelectedSortBy] = useState<string | null>(null);

    const filteredDataItems = useMemo(() => {
        return [...storeData]
            .filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price));
    }, [storeData, searchQuery, sortOrder]);
    const filteredDataRanks = useMemo(() => {
        return [...storeRanksData]
            .filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price));
    }, [storeRanksData, searchQuery, sortOrder]);

    const searchInputRef = useRef<HTMLInputElement>(null);

    return (
        <div className="serverStore">
            <div className="tradeFilterContainer">
                <h3 className="tradeFilter">Filter</h3>
                <FilterBlock
                    title="Categories"
                    options={categories}
                    isOpen={isCategoriesOpenDesktop}
                    setIsOpen={setIsCategoriesOpenDesktop}
                    selectedCategory={selectedCategoryDesktop}
                    setSelectedCategory={setSelectedCategoryDesktop}
                />
            </div>
            <div className="serverStoreContent">
                <div className="serverImgWrapper serverStoreImgWrapper">
                    <Image
                        src={"/assets/img/server-1.png"}
                        width={1000}
                        height={1000}
                        className="serverImg"
                        alt="serverImg"
                    />
                    <div className="serverImgGradient"></div>
                </div>
                <div className="tradeInventorySettings serverInventorySettings">
                    <div className="tradeInventoryInfo">
                        <Link href={"/store"} className="serverStoreBackBtn">
                            <SliderArrowIcon className="serverStoreBackIcon" />
                        </Link>
                        <h2 className="tradeInventoryInfoHeader serverStoreHeader">
                            TRAINING GROUNDS SHOP
                        </h2>
                    </div>

                    <div className="serverStoreSettings">
                        <button
                            className="resultsSettingsFavorite settingsBtnMobile"
                            onClick={() => setIsMobileFilterOpen(true)}
                        >
                            <SettingsIcon />
                        </button>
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
                    </div>

                    <div className="navWrapper tradeNavWrapper serverStoreNavWrapper">
                        <button
                            className={`serverStoreSortBtn sortPriceBtn ${isOpen ? "serverStoreSortBtnActive" : ""}`}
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
                </div>
                {selectedCategoryDesktop === "Ranks" || selectedCategoryMobile === "Ranks" ? (
                    <div className="storeRanks">
                        {filteredDataRanks.map((item) => (
                            <Rank
                                key={item.id}
                                {...item}
                                onClick={() => {
                                    setSelectedItem(item);
                                    setBuyPopupOpen(true);
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="storeItems">
                        {filteredDataItems.map((item) => (
                            <Item
                                key={item.id}
                                {...item}
                                onClick={() => {
                                    setSelectedItem(item);
                                    setBuyPopupOpen(true);
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>
            <BuyPopup
                popupOpen={buyPopupOpen}
                onClose={() => setBuyPopupOpen(false)}
                item={selectedItem}
            />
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
                            title="Categories"
                            options={categories}
                            isOpen={isCategoriesOpenMobile}
                            setIsOpen={setIsCategoriesOpenMobile}
                            selectedCategory={selectedCategoryMobile}
                            setSelectedCategory={setSelectedCategoryMobile}
                        />
                    </div>
                </div>
            ) : (
                ""
            )}
        </div>
    );
}

function BuyPopup({
    popupOpen,
    onClose,
    item,
}: {
    popupOpen: boolean;
    onClose: () => void;
    item: ItemProps | null;
}) {
    const [selectedDuration, setSelectedDuration] = useState("lifetime");
    const [selectedBuyFor, setSelectedBuyFor] = useState("myself");
    if (!item) return null;

    const handleBuy = async () => {
        try {
            const isOk = Math.random() > 0.75;
            if (!isOk) throw new Error("Purchase failed");

            handleSuccessToast(`You successfully bought ${item.name}!`);
            onClose();
        } catch (err) {
            handleErrorToast("Failed to complete purchase. Please try again later.");
            console.error(err);
        }
    };
    if (!item) return null;

    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="buyPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <div className="storeItem storeRank">
                    <ItemBack color={item.color} className="storeRankBack" />
                    <Image
                        src={item.imageSrc}
                        width={1000}
                        height={1000}
                        className="storeRankImg"
                        alt={item.name}
                    />
                    <div className="inventoryItemInfo">
                        <span className="storeRankName">{item.name}</span>
                        <div className="storeItemPriceContainer">
                            <div className="storeItemPriceIconContainer">
                                <Image
                                    src={"/assets/img/gems/gemBack.png"}
                                    width={200}
                                    height={200}
                                    alt="gem"
                                    className="storeItemPriceIconBack"
                                />
                                <Image
                                    src={"/assets/img/gems/gem-1.png"}
                                    width={200}
                                    height={200}
                                    alt="gem"
                                    className="storeItemPriceIcon"
                                />
                            </div>
                            <span className="storeItemPrice">{item.price}</span>
                        </div>
                    </div>
                </div>
                <div className="buyPopupInfoContainer">
                    <div className="buyPopupInfo">
                        <span className="buyPopupInfoContainerHeader">SERVERS</span>
                        <p className="buyPopupInfoContainerText">
                            This product is usable on the following gamemodes
                        </p>
                    </div>
                    <div className="buyPopupServer">
                        <div className="serverImgWrapper buyPopupServerImgWrapper">
                            <Image
                                src={"/assets/img/server-1.png"}
                                width={1000}
                                height={1000}
                                className="serverImg"
                                alt="serverImg"
                            />
                            <div className="serverImgGradient buyPopupGradient"></div>
                        </div>
                        <span className="buyPopupServerText">Trainings Grounds</span>
                    </div>
                </div>
                <div className="buyPopupInfoContainer">
                    <div className="buyPopupInfo">
                        <span className="buyPopupInfoContainerHeader">DURATION</span>
                        <p className="buyPopupInfoContainerText">
                            Please select for how long you would like to own this product
                        </p>
                    </div>
                    <label className="buyPopupSelect">
                        <div className={`tradeFilterCheckbox buyPopupCheckbox active}`}>
                            <input
                                type="radio"
                                name="duration"
                                checked={selectedDuration === "lifetime"}
                                onChange={() => setSelectedDuration("lifetime")}
                                className="tradeFilterCheckboxInput"
                            />
                            <span className="tradeFilterCheckboxCustom storeFilterCheckboxCustom">
                                <CheckIcon />
                            </span>
                        </div>
                        <div className="buyPopupInfo">
                            <span className="buyPopupInfoContainerHeader">Lifetime</span>
                            <p className="buyPopupInfoContainerText">Will never expire!</p>
                        </div>
                    </label>
                </div>
                <div className="buyPopupInfoContainer">
                    <div className="buyPopupInfo">
                        <span className="buyPopupInfoContainerHeader">BUY FOR</span>
                        <p className="buyPopupInfoContainerText">
                            Please select whether you want to buy the product for your or someone
                            else
                        </p>
                    </div>
                    <label className="buyPopupSelect">
                        <div className={`tradeFilterCheckbox buyPopupCheckbox active}`}>
                            <input
                                type="radio"
                                name="buyFor"
                                checked={selectedBuyFor === "myself"}
                                onChange={() => setSelectedBuyFor("myself")}
                                className="tradeFilterCheckboxInput"
                            />
                            <span className="tradeFilterCheckboxCustom storeFilterCheckboxCustom">
                                <CheckIcon />
                            </span>
                        </div>
                        <div className="buyPopupInfo">
                            <span className="buyPopupInfoContainerHeader">Myself</span>
                        </div>
                    </label>
                    <label className="buyPopupSelect">
                        <div className={`tradeFilterCheckbox buyPopupCheckbox active}`}>
                            <input
                                type="radio"
                                name="buyFor"
                                checked={selectedBuyFor === "someoneElse"}
                                onChange={() => setSelectedBuyFor("someoneElse")}
                                className="tradeFilterCheckboxInput"
                            />
                            <span className="tradeFilterCheckboxCustom storeFilterCheckboxCustom">
                                <CheckIcon />
                            </span>
                        </div>
                        <div className="buyPopupInfo">
                            <span className="buyPopupInfoContainerHeader">Someone else</span>
                        </div>
                    </label>
                </div>
                <button className="buyPopupBtn" onClick={handleBuy}>
                    <span>Buy ({item.price} credits)</span>
                </button>
            </div>
        </div>
    );
}

function Item({ id, imageSrc, price, name, color = "#00BC72", onClick }: ItemProps) {
    return (
        <div className="storeItem" onClick={onClick}>
            <ItemBack color={color} />
            <Image src={imageSrc} width={200} height={200} className="storeItemImg" alt={name} />
            <div className="inventoryItemInfo">
                <span className="storeItemName">{name}</span>
                <div className="storeItemPriceContainer">
                    <div className="storeItemPriceIconContainer">
                        <Image
                            src={"/assets/img/gems/gemBack.png"}
                            width={200}
                            height={200}
                            alt="gem"
                            className="storeItemPriceIconBack"
                        />
                        <Image
                            src={"/assets/img/gems/gem-1.png"}
                            width={200}
                            height={200}
                            alt="gem"
                            className="storeItemPriceIcon"
                        />
                    </div>
                    <span className="storeItemPrice">{price}</span>
                </div>
            </div>
        </div>
    );
}

function Rank({ id, imageSrc, price, name, color = "#00BC72", onClick }: ItemProps) {
    return (
        <div className="storeItem storeRank" onClick={onClick}>
            <ItemBack color={color} className="storeRankBack" />
            <Image src={imageSrc} width={1000} height={1000} className="storeRankImg" alt={name} />
            <div className="inventoryItemInfo">
                <span className="storeRankName">{name}</span>
                <div className="storeItemPriceContainer">
                    <div className="storeItemPriceIconContainer">
                        <Image
                            src={"/assets/img/gems/gemBack.png"}
                            width={200}
                            height={200}
                            alt="gem"
                            className="storeItemPriceIconBack"
                        />
                        <Image
                            src={"/assets/img/gems/gem-1.png"}
                            width={200}
                            height={200}
                            alt="gem"
                            className="storeItemPriceIcon"
                        />
                    </div>
                    <span className="storeItemPrice">{price}</span>
                </div>
            </div>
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
                                name={`filter-${title.replace(/\s+/g, "-").toLowerCase()}`}
                                checked={selectedCategory === cat}
                                onChange={(e) => {
                                    e.stopPropagation();
                                    setSelectedCategory(cat);
                                }}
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

interface FilterBlockProps {
    className?: string;
    title: string;
    options: string[];
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    selectedCategory: string | null;
    setSelectedCategory: (cat: string) => void;
}
type ItemProps = {
    id: string;
    imageSrc: string;
    price: string | number;
    name: string;
    color?: string;
    onClick?: () => void;
};

const categories = ["Name colors", "Ranks", "Items", "Trails"];
const sortOptions = ["Price: max", "Price: min"];

const storeData: {
    id: string;
    imageSrc: string;
    price: number;
    name: string;
    color?: string;
}[] = [
    { id: "1", imageSrc: "/assets/img/items/item-1.png", price: 23, name: "Jacket" },
    {
        id: "2",
        imageSrc: "/assets/img/items/item-2.png",
        price: 23,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    { id: "3", imageSrc: "/assets/img/items/item-1.png", price: 3, name: "Lovesmith Pants" },
    { id: "4", imageSrc: "/assets/img/items/item-4.png", price: 23, name: "Lovesmith Pants" },
    { id: "5", imageSrc: "/assets/img/items/item-6.png", price: 63, name: "Lovesmith Pants" },
    { id: "6", imageSrc: "/assets/img/items/item-1.png", price: 83, name: "Lovesmith Pants" },
    {
        id: "7",
        imageSrc: "/assets/img/items/item-3.png",
        price: 23,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    {
        id: "8",
        imageSrc: "/assets/img/items/item-5.png",
        price: 23,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    { id: "9", imageSrc: "/assets/img/items/item-7.png", price: 41, name: "Backpack" },
    { id: "10", imageSrc: "/assets/img/items/item-3.png", price: 23, name: "Lovesmith Pants" },
    {
        id: "11",
        imageSrc: "/assets/img/items/item-1.png",
        price: 23,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    {
        id: "12",
        imageSrc: "/assets/img/items/item-2.png",
        price: 23,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    { id: "13", imageSrc: "/assets/img/items/item-1.png", price: 33, name: "Lovesmith Pants" },
    {
        id: "14",
        imageSrc: "/assets/img/items/item-4.png",
        price: 23,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    {
        id: "15",
        imageSrc: "/assets/img/items/item-6.png",
        price: 23,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    { id: "16", imageSrc: "/assets/img/items/item-1.png", price: 45, name: "Sneakers" },
    {
        id: "17",
        imageSrc: "/assets/img/items/item-2.png",
        price: 12,
        name: "Beanie",
        color: "#FF2C5E",
    },
    {
        id: "18",
        imageSrc: "/assets/img/items/item-3.png",
        price: 99,
        name: "Sunglasses",
        color: "#7EC9FF",
    },
    { id: "19", imageSrc: "/assets/img/items/item-4.png", price: 32, name: "Watch" },
    {
        id: "20",
        imageSrc: "/assets/img/items/item-5.png",
        price: 15,
        name: "Scarf",
        color: "#7EC9FF",
    },
    {
        id: "21",
        imageSrc: "/assets/img/items/item-6.png",
        price: 55,
        name: "Gloves",
        color: "#FF2C5E",
    },
    { id: "22", imageSrc: "/assets/img/items/item-7.png", price: 80, name: "Backpack" },
    { id: "23", imageSrc: "/assets/img/items/item-1.png", price: 22, name: "T-Shirt" },
    {
        id: "24",
        imageSrc: "/assets/img/items/item-2.png",
        price: 67,
        name: "Jeans",
        color: "#FF2C5E",
    },
    {
        id: "25",
        imageSrc: "/assets/img/items/item-3.png",
        price: 49,
        name: "Cap",
        color: "#7EC9FF",
    },
    { id: "26", imageSrc: "/assets/img/items/item-4.png", price: 120, name: "Jacket" },
    {
        id: "27",
        imageSrc: "/assets/img/items/item-5.png",
        price: 37,
        name: "Sneakers",
        color: "#7EC9FF",
    },
    {
        id: "28",
        imageSrc: "/assets/img/items/item-6.png",
        price: 18,
        name: "Socks",
        color: "#FF2C5E",
    },
    { id: "29", imageSrc: "/assets/img/items/item-7.png", price: 59, name: "Hoodie" },
    { id: "30", imageSrc: "/assets/img/items/item-1.png", price: 25, name: "Belt" },
    {
        id: "31",
        imageSrc: "/assets/img/items/item-3.png",
        price: 49,
        name: "Cap",
        color: "#7EC9FF",
    },
    { id: "32", imageSrc: "/assets/img/items/item-4.png", price: 120, name: "Jacket" },
    {
        id: "33",
        imageSrc: "/assets/img/items/item-5.png",
        price: 37,
        name: "Sneakers",
        color: "#7EC9FF",
    },
    {
        id: "34",
        imageSrc: "/assets/img/items/item-6.png",
        price: 18,
        name: "Socks",
        color: "#FF2C5E",
    },
    { id: "35", imageSrc: "/assets/img/items/item-7.png", price: 59, name: "Hoodie" },
];
const storeRanksData: {
    id: string;
    imageSrc: string;
    price: number;
    name: string;
    color?: string;
}[] = [
    {
        id: "1",
        imageSrc: "/assets/img/prime-options/option-1.png",
        price: 200,
        name: "Lovesmith Pants",
    },
    {
        id: "2",
        imageSrc: "/assets/img/prime-options/option-2.png",
        price: 150,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    {
        id: "3",
        imageSrc: "/assets/img/prime-options/option-3.png",
        price: 100,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    {
        id: "4",
        imageSrc: "/assets/img/prime-options/option-4.png",
        price: 50,
        name: "Lovesmith Pants",
    },
    {
        id: "5",
        imageSrc: "/assets/img/prime-options/option-1.png",
        price: 25,
        name: "Lovesmith Pants",
    },
];
