"use client";

import { useRef, useState } from "react";
import type { MouseEvent } from "react";

import type { SearchFiltersProps } from "../types";

import ArrowDownIcon from "~/arrowDown";
import FavoriteIcon from "~/favorite";
import PlusIcon from "~/plus";
import SearchIcon from "~/search";
import SearchClearIcon from "~/searchClear";

const dropdownOptions = ["Newest", "Popular", "Monthly Top", "Weekly Top"];

export default function SearchFilters({
    buttons,
    activeButton,
    tagsOpen,
    onToggleTags,
    onSelectButton,
    onSelectFavorite,
    onSelectMyBuilds,
    onOpenPublish,
    searchTerm,
    onSearchTermChange,
}: SearchFiltersProps) {
    const [isFocused, setIsFocused] = useState(false);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const handleClear = (event: MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        onSearchTermChange("");
        if (searchInputRef.current) {
            searchInputRef.current.blur();
        }
        setIsFocused(false);
    };
    const handleMobileOptionClick = (option: string) => {
        onSelectButton(option);
        onToggleTags();
    };
    return (
        <div className="resultsSettings">
            <div className="resultsPick">
                <div className="navWrapper leaderboardDropdown mobile">
                    <button
                        className={`scheduleGamemodes ${tagsOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                        onClick={onToggleTags}
                        aria-haspopup="listbox"
                        aria-expanded={tagsOpen}
                    >
                        <span>{activeButton}</span>
                        <div
                            style={{ transform: tagsOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                            className="baseIconSize"
                        >
                            <ArrowDownIcon />
                        </div>
                    </button>

                    {tagsOpen && (
                        <div
                            className="navDropdown scheduleDropdown"
                            role="listbox"
                            aria-label="Select filter"
                        >
                            {dropdownOptions.map((option) => (
                                <button
                                    key={option}
                                    className={`navDropdownBtn ${activeButton === option ? "active" : ""}`}
                                    onClick={() => handleMobileOptionClick(option)}
                                    role="option"
                                    aria-selected={activeButton === option}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <div className="resultsSettingsType desktop">
                    {buttons.map((btn) => (
                        <button
                            key={btn}
                            className={`resultsSettingsTypeBtn ${activeButton === btn ? "active" : ""}`}
                            onClick={() => onSelectButton(btn)}
                        >
                            {btn}
                        </button>
                    ))}
                </div>
                <div className="resultsSettingsFavorite" onClick={onSelectFavorite}>
                    <FavoriteIcon
                        className={`favoriteIcon ${activeButton === "Favorite" ? "active" : ""}`}
                    />
                </div>
                <button
                    className={`resultsSettingsTypeBtn resultsSettingsTypeBtn2 ${
                        activeButton === "My Builds" ? "active" : ""
                    }`}
                    onClick={onSelectMyBuilds}
                >
                    My Builds
                </button>
            </div>
            <div className="resultsInteract">
                <div
                    className={`resultsSearch ${isFocused ? "focused" : ""}`}
                    onClick={() => searchInputRef.current?.focus()}
                >
                    <SearchIcon />
                    <input
                        ref={searchInputRef}
                        className="resultsSearchInput"
                        placeholder="Search"
                        value={searchTerm}
                        onChange={(event) => onSearchTermChange(event.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                    />
                    <button
                        className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        onClick={handleClear}
                    >
                        <SearchClearIcon
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        />
                    </button>
                </div>
                <button className="resultPublish" onClick={onOpenPublish}>
                    <PlusIcon />
                    <span className="mobile">Publish</span>
                    <span className="desktop">Publish a base</span>
                </button>
            </div>
        </div>
    );
}
