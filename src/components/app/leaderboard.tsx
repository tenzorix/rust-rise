"use client";

import { useRef, useState } from "react";

import Image from "next/image";

import ArrowDownIcon from "~/arrowDown";
import LogoIcon from "~/logo";
import SearchIcon from "~/search";

export default function Leaderboard() {
    const [activeBtn, setActiveBtn] = useState<string>("10X Players");
    const [isOpen, setIsOpen] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const searchInputRef = useRef<HTMLInputElement>(null);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    const buttons = [
        "10X Players",
        "Bedwars",
        "EU RustFortress - Players",
        "FFA AK 47",
        "FFA  Large",
        "FFA Primitive",
        "FFA T2",
        "FFA Walls",
        "GunGame",
        "Scrims",
    ];

    return (
        <div className="leaderboardContainer">
            <h1 className="leaderboardHeader">Leaderboard</h1>
            <div className="leaderboardMiniContainer">
                <div className="leaderboard">
                    <div className="leaderboardFilter">
                        <div className="leaderboardFilterUp">
                            <div className="resultsSettingsType">
                                {buttons.map((btn) => (
                                    <button
                                        key={btn}
                                        className={`resultsSettingsTypeBtn ${activeBtn === btn ? "active" : ""}`}
                                        onClick={() => setActiveBtn(btn)}
                                    >
                                        {btn}
                                    </button>
                                ))}
                            </div>
                            <div className="navWrapper leaderboardDropdown">
                                <button
                                    className={`scheduleGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                                    onClick={toggleDropdown}
                                >
                                    <span>59 season</span>
                                    <div
                                        style={{
                                            transition: "0.3s",
                                            width: "24px",
                                            height: "24px",
                                            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                            transformOrigin: "50% 50%",
                                        }}
                                    >
                                        <ArrowDownIcon />
                                    </div>
                                </button>

                                {isOpen && (
                                    <div className="navDropdown scheduleDropdown">
                                        <button className="navDropdownBtn" onClick={toggleDropdown}>
                                            Season 1
                                        </button>
                                        <button className="navDropdownBtn" onClick={toggleDropdown}>
                                            Season 2
                                        </button>
                                        <button className="navDropdownBtn" onClick={toggleDropdown}>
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
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="8"
                                    height="8"
                                    viewBox="0 0 8 8"
                                    fill="none"
                                >
                                    <path
                                        d="M0.4697 0.4698C0.7443 0.1952 1.1791 0.1778 1.4736 0.4181L1.5303 0.4698L7.5303 6.4698L7.582 6.5265C7.8223 6.8211 7.8049 7.2558 7.5303 7.5304C7.2557 7.805 6.8209 7.8225 6.5264 7.5822L6.4697 7.5304L0.4697 1.5304L0.418 1.4738C0.1777 1.1792 0.1951 0.7444 0.4697 0.4698Z
                                                            M6.4697 0.4697C6.7626 0.1768 7.2374 0.1768 7.5303 0.4697C7.8232 0.7626 7.8232 1.2373 7.5303 1.5302L1.5303 7.5302C1.2374 7.8231 0.7626 7.8231 0.4697 7.5302C0.1768 7.2373 0.1768 6.7626 0.4697 6.4697L6.4697 0.4697Z"
                                        className={`resultSearchClear ${isFocused ? "active" : ""}`}
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div className="leaderboardResults">
                        <div className="leaderboardResultsStatsContainer">
                            <div className="leaderboardResultsNum">#</div>
                            <div className="leaderboardResultsStatsNames">
                                <div className="leaderboardResultsPlayer">PLAYER</div>
                                <div className="leaderboardResultsPrime">PRIME</div>
                                <div className="leaderboardResultsStat">PLAYTIME</div>
                                <div className="leaderboardResultsStat">KILLS</div>
                                <div className="leaderboardResultsStat">DEATHS</div>
                                <div className="leaderboardResultsStat">KDR</div>
                                <div className="leaderboardResultsStat">MAZEWON</div>
                                <div className="leaderboardResultsStat">MAZEKILLS</div>
                                <div className="leaderboardResultsStat">ROAMSWON</div>
                                <div className="leaderboardResultsStat">ROAMSKILLS</div>
                                <div className="leaderboardResultsStat">DAMAGE</div>
                            </div>
                        </div>

                        {players.map((player, place) => (
                            <div className="leaderboardResultsStatsContainer" key={player.id}>
                                <div
                                    className={`leaderboardResultsNum ${
                                        place === 0 ? "leaderboardFirstPlaceNum" : ""
                                    }`}
                                >
                                    {player.id}
                                </div>

                                <div
                                    className={`leaderboardResultsStats ${
                                        place === 0
                                            ? "leaderboardFirstPlace"
                                            : place === 1
                                              ? "leaderboardSecondPlace"
                                              : place === 2
                                                ? "leaderboardThirdPlace"
                                                : ""
                                    }`}
                                >
                                    <div className="leaderboardResultsPlayer">
                                        <div className="baseUser leaderboardUser">
                                            <div className="baseUserPhoto leaderboardUserImgContainer">
                                                <Image
                                                    src={player.img}
                                                    width={100}
                                                    height={100}
                                                    alt="user"
                                                    className="leaderboardUserImg"
                                                />
                                            </div>
                                            <span>{player.name}</span>
                                        </div>
                                    </div>

                                    <div className="leaderboardResultsPrime">
                                        {player.isPrime && (
                                            <div className="leaderboardResultsPrimeCard">
                                                <LogoIcon />
                                                <span>PRIME</span>
                                            </div>
                                        )}
                                    </div>

                                    {player.stats.map((stat, index) => (
                                        <div className="leaderboardResultsStat" key={index}>
                                            {stat}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="leaderboardSwitchPages">
                        <div className="leaderboardSwitchPage leaderboardSwitchPageActive">1</div>
                        <div className="leaderboardSwitchPage">2</div>
                        <div className="leaderboardSwitchPage">3</div>
                        <div className="leaderboardSwitchPage">4</div>
                        <div className="leaderboardSwitchPage">...</div>
                        <div className="leaderboardSwitchPage">234</div>
                    </div>
                </div>
                <div className="leaderboardPrime">
                    <div className="leaderboardPrimeHead">
                        <div className="leaderboardPrimePriceContainer">
                            <h3 className="leaderboardPrimePriceHeader">ALLOCATION:</h3>
                            <h3 className="leaderboardPrimePriceHeader leaderboardPrimePrice">
                                250€
                            </h3>
                        </div>
                        <button className="leaderboardPrimeHeadBtn">Become Prime</button>
                    </div>
                    {primeOptions.map((option, index) => (
                        <div className="leaderboardPrimeOption" key={index}>
                            <Image
                                src={option.src}
                                width={50}
                                height={50}
                                alt="prime option"
                                className="leaderboardPrimeOptionImg"
                            />
                            <span className="leaderboardPrimeOptionName">{option.name}</span>
                            <div className="leaderboardPrimeOptionPrice">{option.price}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const primeOptions = [
    { src: "/assets/img/prime-options/option-1.png", name: "Lovesmith Pants", price: "250€" },
    { src: "/assets/img/prime-options/option-2.png", name: "Lovesmith Pants", price: "250€" },
    { src: "/assets/img/prime-options/option-3.png", name: "Lovesmith Pants", price: "250€" },
    { src: "/assets/img/prime-options/option-4.png", name: "Lovesmith Pants", price: "250€" },
    { src: "/assets/img/prime-options/option-1.png", name: "Lovesmith Pants", price: "250€" },
];

const players = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    img: "/assets/img/base.png",
    name: `Hanks342`,
    stats: ["--_--", 176, 178, "NaN", "--_--", 0, 0, "--_--", 60.659],
    isPrime: true,
}));
