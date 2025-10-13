"use client";

import { useCallback, useMemo, useRef, useState } from "react";

import type { ServerStoreItemProps } from "./../types";
import ServerBuyPopup from "./server-buy-popup";
import ServerItem from "./server-item";
import ServerRank from "./server-rank";
import StoreFilters from "./store-filters";
import StoreHeader from "./store-header";

import { useStoreFilter } from "@/hooks/useStoreFilter";

import {
    SERVER_STORE_CATEGORIES,
    SERVER_STORE_ITEMS,
    SERVER_STORE_RANKS,
    SERVER_STORE_SORT_OPTIONS,
} from "@/constants/server-store";

export default function ServerStore() {
    const [buyPopupOpen, setBuyPopupOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<ServerStoreItemProps | null>(null);
    const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

    const [isCategoriesOpenDesktop, setIsCategoriesOpenDesktop] = useState(false);
    const [isCategoriesOpenMobile, setIsCategoriesOpenMobile] = useState(false);
    const [isSortByOpen, setIsSortByOpen] = useState(false);

    const [selectedCategoryDesktop, setSelectedCategoryDesktop] = useState<string | null>(null);
    const [selectedCategoryMobile, setSelectedCategoryMobile] = useState<string | null>(null);
    const [selectedSortBy, setSelectedSortBy] = useState<string | null>(null);

    const searchInputRef = useRef<HTMLInputElement>(null);

    const handleSortSelection = useCallback(
        (order: "asc" | "desc") => {
            setSortOrder(order);
            setIsSortDropdownOpen(false);
        },
        [setIsSortDropdownOpen, setSortOrder],
    );

    const toggleSortDropdown = useCallback(() => {
        setIsSortDropdownOpen((prev) => !prev);
    }, [setIsSortDropdownOpen]);

    const handleOpenMobileFilters = useCallback(
        () => setIsMobileFilterOpen(true),
        [setIsMobileFilterOpen],
    );
    const handleCloseMobileFilters = useCallback(
        () => setIsMobileFilterOpen(false),
        [setIsMobileFilterOpen],
    );

    const { filteredItems, filteredRanks } = useStoreFilter({
        items: SERVER_STORE_ITEMS,
        ranks: SERVER_STORE_RANKS,
        searchQuery,
        sortOrder,
    });

    const filtersConfig = useMemo(
        () => ({
            categories: SERVER_STORE_CATEGORIES,
            sortOptions: SERVER_STORE_SORT_OPTIONS,
            desktop: {
                isOpen: isCategoriesOpenDesktop,
                setIsOpen: setIsCategoriesOpenDesktop,
                selectedCategory: selectedCategoryDesktop,
                setSelectedCategory: (cat: string) => setSelectedCategoryDesktop(cat),
            },
            mobile: {
                isFilterOpen: isMobileFilterOpen,
                closeFilter: handleCloseMobileFilters,
                categories: {
                    isOpen: isCategoriesOpenMobile,
                    setIsOpen: setIsCategoriesOpenMobile,
                    selectedCategory: selectedCategoryMobile,
                    setSelectedCategory: (cat: string) => setSelectedCategoryMobile(cat),
                },
                sort: {
                    isOpen: isSortByOpen,
                    setIsOpen: setIsSortByOpen,
                    selectedCategory: selectedSortBy,
                    setSelectedCategory: (cat: string) => setSelectedSortBy(cat),
                },
            },
        }),
        [
            handleCloseMobileFilters,
            setIsCategoriesOpenDesktop,
            setIsCategoriesOpenMobile,
            setSelectedCategoryDesktop,
            setSelectedCategoryMobile,
            setSelectedSortBy,
            setIsSortByOpen,
            isCategoriesOpenDesktop,
            isCategoriesOpenMobile,
            isMobileFilterOpen,
            isSortByOpen,
            selectedCategoryDesktop,
            selectedCategoryMobile,
            selectedSortBy,
        ],
    );

    const headerConfig = useMemo(
        () => ({
            title: "TRAINING GROUNDS SHOP",
            backHref: "/store",
            search: {
                query: searchQuery,
                setQuery: setSearchQuery,
                isFocused: isSearchFocused,
                setIsFocused: setIsSearchFocused,
                inputRef: searchInputRef,
            },
            mobileFilters: {
                open: handleOpenMobileFilters,
            },
            sort: {
                order: sortOrder,
                isDropdownOpen: isSortDropdownOpen,
                toggleDropdown: toggleSortDropdown,
                selectOrder: handleSortSelection,
            },
        }),
        [
            handleOpenMobileFilters,
            handleSortSelection,
            isSearchFocused,
            isSortDropdownOpen,
            setIsSearchFocused,
            setSearchQuery,
            toggleSortDropdown,
            searchInputRef,
            searchQuery,
            sortOrder,
        ],
    );

    return (
        <div className="serverStore">
            <StoreFilters config={filtersConfig} />
            <div className="serverStoreContent">
                <StoreHeader config={headerConfig} />
                {selectedCategoryDesktop === "Ranks" || selectedCategoryMobile === "Ranks" ? (
                    <div className="storeRanks">
                        {filteredRanks.map((item) => (
                            <ServerRank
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
                        {filteredItems.map((item) => (
                            <ServerItem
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
            <ServerBuyPopup
                popupOpen={buyPopupOpen}
                onClose={() => setBuyPopupOpen(false)}
                item={selectedItem}
            />
        </div>
    );
}
