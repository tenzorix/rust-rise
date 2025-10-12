"use client";

import { useRef, useState } from "react";

import ArrowDownIcon from "~/arrowDown";
import SearchIcon from "~/search";
import SearchClearIcon from "~/searchClear";

import styles from "./../../../../public/shared/styles/leaderboard.module.scss";

type LeaderboardFilterProps = {
    tabs: string[];
    activeTab: string;
    onTabChange: (tab: string) => void;
    isMobile: boolean;
};

export default function LeaderboardFilter({
    tabs,
    activeTab,
    onTabChange,
    isMobile,
}: LeaderboardFilterProps) {
    const [isSeasonOpen, setIsSeasonOpen] = useState(false);
    const [isTypesOpen, setIsTypesOpen] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const handleSeasonToggle = () => setIsSeasonOpen((prev) => !prev);
    const handleTypesToggle = () => setIsTypesOpen((prev) => !prev);

    return (
        <div className={styles.leaderboardFilter}>
            <div className={styles.leaderboardFilterUp}>
                {isMobile ? (
                    <div className="navWrapper leaderboardDropdown">
                        <button
                            className={`scheduleGamemodes ${styles.leaderboardGamemodes} ${
                                isTypesOpen ? "navBtnActive scheduleBtnWrapper" : ""
                            }`}
                            onClick={handleTypesToggle}
                        >
                            <span>{activeTab}</span>
                            <div
                                style={{
                                    transition: "0.3s",
                                    transform: isTypesOpen ? "rotate(180deg)" : "rotate(0deg)",
                                    transformOrigin: "50% 50%",
                                }}
                                className="baseIconSize"
                            >
                                <ArrowDownIcon />
                            </div>
                        </button>

                        {isTypesOpen && (
                            <div className="navDropdown scheduleDropdown">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab}
                                        className={`navDropdownBtn ${activeTab === tab ? "active" : ""}`}
                                        onClick={() => {
                                            onTabChange(tab);
                                            handleTypesToggle();
                                        }}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="resultsSettingsType">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                className={`resultsSettingsTypeBtn ${activeTab === tab ? "active" : ""}`}
                                onClick={() => onTabChange(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                )}

                <div
                    className={`navWrapper leaderboardDropdown ${styles.leaderboardGamemodesDropdown}`}
                >
                    <button
                        className={`scheduleGamemodes ${styles.leaderboardGamemodes} ${
                            isSeasonOpen ? "navBtnActive scheduleBtnWrapper" : ""
                        }`}
                        onClick={handleSeasonToggle}
                    >
                        <span>59 season</span>
                        <div
                            style={{
                                transition: "0.3s",
                                transform: isSeasonOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transformOrigin: "50% 50%",
                            }}
                            className="baseIconSize"
                        >
                            <ArrowDownIcon />
                        </div>
                    </button>

                    {isSeasonOpen && (
                        <div className="navDropdown scheduleDropdown">
                            <button className="navDropdownBtn" onClick={handleSeasonToggle}>
                                Season 1
                            </button>
                            <button className="navDropdownBtn" onClick={handleSeasonToggle}>
                                Season 2
                            </button>
                            <button className="navDropdownBtn" onClick={handleSeasonToggle}>
                                Season 3
                            </button>
                        </div>
                    )}
                </div>
            </div>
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
                    onClick={(e) => {
                        e.stopPropagation();
                        if (searchInputRef.current) {
                            searchInputRef.current.value = "";
                            searchInputRef.current.blur();
                            setIsFocused(false);
                        }
                    }}
                >
                    <SearchClearIcon className={`resultSearchClear ${isFocused ? "active" : ""}`} />
                </button>
            </div>
        </div>
    );
}
