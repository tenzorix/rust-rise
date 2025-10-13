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

type StoreHeaderConfig = {
    title: string;
    backHref: string;
    search: {
        query: string;
        setQuery: Dispatch<SetStateAction<string>>;
        isFocused: boolean;
        setIsFocused: Dispatch<SetStateAction<boolean>>;
        inputRef: RefObject<HTMLInputElement>;
    };
    mobileFilters: {
        open: () => void;
    };
    sort: {
        order: SortOrder;
        isDropdownOpen: boolean;
        toggleDropdown: () => void;
        selectOrder: (order: SortOrder) => void;
    };
};

type StoreHeaderProps = {
    config: StoreHeaderConfig;
};

export default function StoreHeader({ config }: StoreHeaderProps) {
    const {
        title,
        backHref,
        search: { query, setQuery, isFocused, setIsFocused, inputRef },
        mobileFilters,
        sort,
    } = config;

    const handleClearSearch = () => {
        setQuery("");
        inputRef.current?.blur();
        setIsFocused(false);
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
                        onClick={mobileFilters.open}
                    >
                        <SettingsIcon />
                    </button>
                    <div
                        className={`resultsSearch ${isFocused ? "focused" : ""}`}
                        onClick={() => inputRef.current?.focus()}
                    >
                        <SearchIcon />
                        <input
                            ref={inputRef}
                            className="resultsSearchInput"
                            placeholder="Search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                        />
                        <button
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClearSearch();
                            }}
                        >
                            <SearchClearIcon
                                className={`resultSearchClear ${isFocused ? "active" : ""}`}
                            />
                        </button>
                    </div>
                </div>

                <div className="navWrapper tradeNavWrapper serverStoreNavWrapper">
                    <button
                        className={`serverStoreSortBtn sortPriceBtn ${
                            sort.isDropdownOpen ? "serverStoreSortBtnActive" : ""
                        }`}
                        onClick={sort.toggleDropdown}
                    >
                        <div className="sortPriceBtnIcon">
                            <SortPriceIcon />
                        </div>
                        <span className="sortPriceText">
                            Price: {sort.order === "asc" ? "min" : "max"}
                        </span>
                        <div
                            style={{
                                transition: "0.3s",
                                width: "2rem",
                                height: "2rem",
                                transform: sort.isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transformOrigin: "50% 50%",
                            }}
                        >
                            <ArrowDownIcon />
                        </div>
                    </button>
                    {sort.isDropdownOpen && (
                        <div className="navDropdown tradeDropdown">
                            <button
                                className="navDropdownBtn tradeDropdownBtn"
                                onClick={() => sort.selectOrder("desc")}
                            >
                                <div className="sortPriceBtnIcon">
                                    <SortPriceIcon />
                                </div>
                                <span className="sortPriceText">Price: max</span>
                            </button>
                            <button
                                className="navDropdownBtn tradeDropdownBtn"
                                onClick={() => sort.selectOrder("asc")}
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
