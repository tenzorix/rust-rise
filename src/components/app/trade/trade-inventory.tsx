"use client";

import { useEffect, useRef, useState } from "react";

import { Skeleton } from "../skeleton";
import type { TradeInventoryProps, TradeItemWithSide } from "./../types";
import { FilterBlock } from "./trade-filter-block";
import Image from "next/image";

import { useTradeStore } from "@/store/use-trade-store";

import { useFilteredItems } from "@/hooks/useFilteredItems";

import {
    TRADE_CATEGORIES,
    TRADE_INVENTORY_MY,
    TRADE_INVENTORY_RISE,
    TRADE_SORT_OPTIONS,
    TRADE_TYPES,
} from "@/constants/trade";

import ArrowDownIcon from "~/arrowDown";
import ItemBack from "~/itemBack";
import ItemBackSelected from "~/itemBackSelected";
import LogoIcon from "~/logo";
import SearchIcon from "~/search";
import SearchClearIcon from "~/searchClear";
import SettingsIcon from "~/settings";
import SliderArrowIcon from "~/slider-arrow";
import SortPriceIcon from "~/sortPrice";
import UpdateIcon from "~/update";

export function Inventory({ title, rise, isMobile }: TradeInventoryProps) {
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

    const filteredDataMy = useFilteredItems(TRADE_INVENTORY_MY, searchQuery, sortOrder);
    const filteredDataRise = useFilteredItems(TRADE_INVENTORY_RISE, searchQuery, sortOrder);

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
                    ) : null}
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
                            <SearchClearIcon
                                className={`resultSearchClear ${isFocused ? "active" : ""}`}
                            />
                        </button>
                    </div>
                    {isMobile ? null : (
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
                                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                    }}
                                    className="baseIconSize"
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
                            // TODO: очень много пропсов, необходимо оптимизировать
                            className="storeTagsActiveSortBy"
                            title="Sort By"
                            options={TRADE_SORT_OPTIONS}
                            isOpen={isSortByOpen}
                            setIsOpen={setIsSortByOpen}
                            selectedCategory={selectedSortBy}
                            setSelectedCategory={setSelectedSortBy}
                        />
                        <FilterBlock
                            // TODO: очень много пропсов, необходимо оптимизировать
                            className="tradeTagsActiveCategories"
                            title="Categories"
                            options={TRADE_CATEGORIES}
                            isOpen={isCategoriesOpenMobile}
                            setIsOpen={setIsCategoriesOpenMobile}
                            selectedCategory={selectedCategoryMobile1}
                            setSelectedCategory={setSelectedCategoryMobile1}
                        />
                        <FilterBlock
                            // TODO: очень много пропсов, необходимо оптимизировать
                            className="tradeTagsActiveCategories"
                            title="Type"
                            options={TRADE_TYPES}
                            isOpen={isTypesOpenMobile}
                            setIsOpen={setIsTypesOpenMobile}
                            selectedCategory={selectedCategoryMobile2}
                            setSelectedCategory={setSelectedCategoryMobile2}
                        />
                    </div>
                </div>
            ) : null}
        </div>
    );
}

export function Item({
    side,
    id,
    imageSrc,
    price,
    name,
    color = "#00BC72",
    imgSize,
}: TradeItemWithSide) {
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
