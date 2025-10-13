"use client";

import { useRef, useState } from "react";

import Image from "next/image";

import LinkIcon from "~/link";
import SearchClearIcon from "~/searchClear";

export function TradeLinkTab() {
    const searchInputRef = useRef<HTMLInputElement>(null);
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div className="tradeLinkContainer">
            <h2 className="profileHeader">TRADE LINK</h2>
            <div className="tradeLinkInfo">
                <div
                    className={`resultsSearch reviewInput ${isFocused ? "focused focusedTrade" : ""}`}
                    onClick={() => searchInputRef.current?.focus()}
                >
                    <LinkIcon />
                    <input
                        ref={searchInputRef}
                        className="resultsSearchInput"
                        placeholder="Your trade link"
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
                        <SearchClearIcon
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        />
                    </button>
                </div>
                <button className="tradeShowLinkBtn">Show link</button>
            </div>
            <div className="tradeLinkImgContainer">
                <Image
                    src={"/assets/img/tradeLink.png"}
                    width={1000}
                    height={1000}
                    alt="trade link"
                    className="tradeLinkImg"
                />
            </div>
        </div>
    );
}
