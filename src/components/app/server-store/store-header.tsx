import type { Dispatch, RefObject, SetStateAction } from "react";

import Image from "next/image";
import Link from "next/link";

import ArrowDownIcon from "~/arrowDown";
import SearchIcon from "~/search";
import SearchClearIcon from "~/searchClear";
import SettingsIcon from "~/settings";
import SliderArrowIcon from "~/slider-arrow";
import SortPriceIcon from "~/sortPrice";

type SortOrder = "asc" | "desc";

type StoreHeaderProps = {
    title: string;
    backHref: string;
    searchQuery: string;
    setSearchQuery: Dispatch<SetStateAction<string>>;
    isSearchFocused: boolean;
    setIsSearchFocused: Dispatch<SetStateAction<boolean>>;
    searchInputRef: RefObject<HTMLInputElement>;
    onOpenMobileFilters: () => void;
    sortOrder: SortOrder;
    isSortDropdownOpen: boolean;
    setIsSortDropdownOpen: Dispatch<SetStateAction<boolean>>;
    onSelectSortOrder: (order: SortOrder) => void;
};

export default function StoreHeader({
    title,
    backHref,
    searchQuery,
    setSearchQuery,
    isSearchFocused,
    setIsSearchFocused,
    searchInputRef,
    onOpenMobileFilters,
    sortOrder,
    isSortDropdownOpen,
    setIsSortDropdownOpen,
    onSelectSortOrder,
}: StoreHeaderProps) {
    const handleClearSearch = () => {
        setSearchQuery("");
        searchInputRef.current?.blur();
        setIsSearchFocused(false);
    };

    return (
        <>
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
                    <Link href={backHref} className="serverStoreBackBtn">
                        <SliderArrowIcon className="serverStoreBackIcon" />
                    </Link>
                    <h2 className="tradeInventoryInfoHeader serverStoreHeader">{title}</h2>
                </div>

                <div className="serverStoreSettings">
                    <button
                        className="resultsSettingsFavorite settingsBtnMobile"
                        onClick={onOpenMobileFilters}
                    >
                        <SettingsIcon />
                    </button>
                    <div
                        className={`resultsSearch ${isSearchFocused ? "focused" : ""}`}
                        onClick={() => searchInputRef.current?.focus()}
                    >
                        <SearchIcon />
                        <input
                            ref={searchInputRef}
                            className="resultsSearchInput"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setIsSearchFocused(false)}
                        />
                        <button
                            className={`resultSearchClear ${isSearchFocused ? "active" : ""}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClearSearch();
                            }}
                        >
                            <SearchClearIcon
                                className={`resultSearchClear ${isSearchFocused ? "active" : ""}`}
                            />
                        </button>
                    </div>
                </div>

                <div className="navWrapper tradeNavWrapper serverStoreNavWrapper">
                    <button
                        className={`serverStoreSortBtn sortPriceBtn ${
                            isSortDropdownOpen ? "serverStoreSortBtnActive" : ""
                        }`}
                        onClick={() => setIsSortDropdownOpen((prev) => !prev)}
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
                                transform: isSortDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transformOrigin: "50% 50%",
                            }}
                        >
                            <ArrowDownIcon />
                        </div>
                    </button>
                    {isSortDropdownOpen && (
                        <div className="navDropdown tradeDropdown">
                            <button
                                className="navDropdownBtn tradeDropdownBtn"
                                onClick={() => onSelectSortOrder("desc")}
                            >
                                <div className="sortPriceBtnIcon">
                                    <SortPriceIcon />
                                </div>
                                <span className="sortPriceText">Price: max</span>
                            </button>
                            <button
                                className="navDropdownBtn tradeDropdownBtn"
                                onClick={() => onSelectSortOrder("asc")}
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
        </>
    );
}
