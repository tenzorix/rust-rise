"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import BaseGrid from "../base/base-grid";
import type { BaseBrowserItem } from "../types";
import PublishModal from "./publish-modal";
import SearchFilters from "./search-filters";

import { useSearch } from "@/hooks/useSearch";

const buttons = ["Newest", "Popular", "Monthly Top", "Weekly Top"];

const bases: BaseBrowserItem[] = Array.from({ length: 32 }, (_, index) => ({
    id: `results-${index}`,
    href: "/base-browser/base",
    imageSrc: "/assets/img/base.png",
    materials: [
        { src: "/assets/img/materials/metal.png", amount: "120K" },
        { src: "/assets/img/materials/high-metal.png", amount: "120K" },
        { src: "/assets/img/materials/stones.png", amount: "120K" },
    ],
    tags: ["Duo", "Solo", "Farm"],
    name: "Metal Fragments",
    userPhoto: "/assets/img/base.png",
    userName: "Hanks342",
    timeAgo: "2 days ago",
}));

export default function ResultsBrowser() {
    const [activeBtn, setActiveBtn] = useState<string>("Newest");
    const [popupOpen, setPopupOpen] = useState(false);
    const [tagsOpen, setTagsOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [favoriteBaseIds, setFavoriteBaseIds] = useState<Set<string>>(() => new Set());

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const filteredBases = useSearch(bases, searchTerm, (base) => base.name);

    const handleFavoriteToggle = useCallback((id: string) => {
        setFavoriteBaseIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    }, []);

    const onToggleTags = useCallback(() => setTagsOpen((prev) => !prev), []);
    const onSelectButton = useCallback((val: string) => setActiveBtn(val), []);
    const onSelectFavorite = useCallback(() => setActiveBtn("Favorite"), []);
    const onSelectMyBuilds = useCallback(() => setActiveBtn("My Builds"), []);
    const onOpenPublish = useCallback(() => setPopupOpen(true), []);
    const onSearchTermChange = useCallback((val: string) => setSearchTerm(val), []);

    const searchFiltersProps = useMemo(
        () => ({
            buttons,
            activeButton: activeBtn,
            tagsOpen,
            onToggleTags,
            onSelectButton,
            onSelectFavorite,
            onSelectMyBuilds,
            onOpenPublish,
            searchTerm,
            onSearchTermChange,
        }),
        [
            activeBtn,
            tagsOpen,
            onToggleTags,
            onSelectButton,
            onSelectFavorite,
            onSelectMyBuilds,
            onOpenPublish,
            searchTerm,
            onSearchTermChange,
        ],
    );

    return (
        <>
            <div className="resultsBrowserContainer">
                <h1 className="resultsBrowserHeader">Base Browser</h1>
                <div className="resultsBrowser">
                    <SearchFilters {...searchFiltersProps} />

                    <BaseGrid
                        bases={bases}
                        filteredBases={filteredBases}
                        loading={loading}
                        favoriteBaseIds={favoriteBaseIds}
                        onFavoriteToggle={handleFavoriteToggle}
                    />
                </div>
            </div>

            <PublishModal popupOpen={popupOpen} onClose={() => setPopupOpen(false)} />
        </>
    );
}
