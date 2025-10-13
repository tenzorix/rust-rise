"use client";

import { useRef, useState } from "react";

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

    const handleSortSelection = (order: "asc" | "desc") => {
        setSortOrder(order);
        setIsSortDropdownOpen(false);
    };

    const handleOpenMobileFilters = () => setIsMobileFilterOpen(true);
    const handleCloseMobileFilters = () => setIsMobileFilterOpen(false);

    const { filteredItems, filteredRanks } = useStoreFilter({
        items: SERVER_STORE_ITEMS,
        ranks: SERVER_STORE_RANKS,
        searchQuery,
        sortOrder,
    });

    return (
        <div className="serverStore">
            <StoreFilters
                // TODO: очень много пропсов, необходимо оптимизировать
                categories={SERVER_STORE_CATEGORIES}
                sortOptions={SERVER_STORE_SORT_OPTIONS}
                isCategoriesOpenDesktop={isCategoriesOpenDesktop}
                setIsCategoriesOpenDesktop={setIsCategoriesOpenDesktop}
                selectedCategoryDesktop={selectedCategoryDesktop}
                setSelectedCategoryDesktop={setSelectedCategoryDesktop}
                isMobileFilterOpen={isMobileFilterOpen}
                onCloseMobileFilter={handleCloseMobileFilters}
                isSortByOpen={isSortByOpen}
                setIsSortByOpen={setIsSortByOpen}
                selectedSortBy={selectedSortBy}
                setSelectedSortBy={setSelectedSortBy}
                isCategoriesOpenMobile={isCategoriesOpenMobile}
                setIsCategoriesOpenMobile={setIsCategoriesOpenMobile}
                selectedCategoryMobile={selectedCategoryMobile}
                setSelectedCategoryMobile={setSelectedCategoryMobile}
            />
            <div className="serverStoreContent">
                <StoreHeader
                    // TODO: очень много пропсов, необходимо оптимизировать
                    title="TRAINING GROUNDS SHOP"
                    backHref="/store"
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    isSearchFocused={isSearchFocused}
                    setIsSearchFocused={setIsSearchFocused}
                    searchInputRef={searchInputRef}
                    onOpenMobileFilters={handleOpenMobileFilters}
                    sortOrder={sortOrder}
                    isSortDropdownOpen={isSortDropdownOpen}
                    setIsSortDropdownOpen={setIsSortDropdownOpen}
                    onSelectSortOrder={handleSortSelection}
                />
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
