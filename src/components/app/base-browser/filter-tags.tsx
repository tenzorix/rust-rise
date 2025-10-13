"use client";

import { useRef, useState } from "react";

import type { FilterTagsProps } from "./../types";

import ArrowDownIcon from "~/arrowDown";
import SearchIcon from "~/search";
import SearchClearIcon from "~/searchClear";

export function FilterTags({
    isOpen,
    onToggle,
    tags,
    activeTags,
    onToggleTag,
    onResetTags,
}: FilterTagsProps) {
    const [isFocused, setIsFocused] = useState(false);
    const searchInputRef = useRef<HTMLInputElement>(null);

    return (
        <div className={`filterTags ${isOpen ? "filterTagsTagsActive" : ""}`} onClick={onToggle}>
            <div className="filterMaterialContentContainer">
                <div className="filterMaterialContent">
                    <span className="filterName">Tags</span>
                </div>
                <div
                    style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                    className="filterMaterialArrow"
                >
                    <ArrowDownIcon />
                </div>
            </div>
            <div
                className={`filterTagsContent ${isOpen ? "filterTagsContentActive" : ""}`}
                onClick={(event) => event.stopPropagation()}
            >
                <div
                    className={`resultsSearch leaderboardSearch ${isFocused ? "focused" : ""}`}
                    onClick={() => searchInputRef.current?.focus()}
                >
                    <SearchIcon />
                    <input
                        ref={searchInputRef}
                        className="resultsSearchInput"
                        placeholder="Search"
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                    />
                    <button
                        className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        onClick={(event) => {
                            event.stopPropagation();
                            if (searchInputRef.current) {
                                searchInputRef.current.value = "";
                                searchInputRef.current.blur();
                                setIsFocused(false);
                            }
                        }}
                    >
                        <SearchClearIcon
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        />
                    </button>
                </div>
                <div className="baseTags publishTags">
                    {tags.map((tag) => (
                        <div
                            key={tag}
                            onClick={() => onToggleTag(tag)}
                            className={`publishTag ${
                                activeTags.includes(tag) ? "publishTagActive" : ""
                            }`}
                        >
                            {tag}
                        </div>
                    ))}
                </div>
                <button
                    className="filterClear filterClearTags"
                    onClick={(event) => {
                        event.stopPropagation();
                        onResetTags();
                    }}
                >
                    Reset tags
                </button>
            </div>
        </div>
    );
}
