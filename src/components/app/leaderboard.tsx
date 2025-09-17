"use client";

import { useEffect, useRef, useState } from "react";

import { Skeleton } from "./skeleton";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

import ArrowDownIcon from "~/arrowDown";
import LogoIcon from "~/logo";
import SearchIcon from "~/search";

type Player = {
    id: number;
    img: string;
    name: string;
    stats: (string | number)[];
    isPrime: boolean;
};

const primeOptions = [
    { src: "/assets/img/prime-options/option-1.png", name: "Lovesmith Pants", price: "250€" },
    { src: "/assets/img/prime-options/option-2.png", name: "Lovesmith Pants", price: "250€" },
    { src: "/assets/img/prime-options/option-3.png", name: "Lovesmith Pants", price: "250€" },
    { src: "/assets/img/prime-options/option-4.png", name: "Lovesmith Pants", price: "250€" },
    { src: "/assets/img/prime-options/option-1.png", name: "Lovesmith Pants", price: "250€" },
];

function createPlayers(count: number, statsTemplate: (string | number)[]): Player[] {
    return Array.from({ length: count }, (_, i) => ({
        id: i + 1,
        img: "/assets/img/base.png",
        name: `Hanks${i + 1}`,
        stats: [...statsTemplate],
        isPrime: true,
    }));
}

const tenXStats = ["--_--", 176, 178, "NaN", "--_--", 0, 0, "--_--", 60.659];
const bedwarsStats = ["--_--", 176, "NaN", "--_--", 0, 0, "--_--", 60.659, 60.659];
const euStats = ["--_--", 176, 176, "NaN", 60.659];
const ffaAkStats = ["--_--", 176, "NaN", "--_--", 0, 0, "--_--"];
const ffaLargeStats = ["--_--", 176, "NaN", "--_--", 0, 0];
const ffaPrimitiveStats = ["--_--", 176, 176, "NaN", 0, 0];
const ffaT2Stats = ["--_--", 176, 176, "--_--", "NaN", 0, 0];
const ffaWallsStats = ["--_--", 176, "NaN", "--_--", 0, 0, "--_--"];
const gunGameStats = ["--_--", 176, "NaN", "--_--", 0, 0, "--_--"];
const scrimsStats = ["--_--", 176, 176, "NaN", "--_--", 0, 0, "--_--", 60.659, 60.659, 60.659];

const tenXPlayers = createPlayers(100, tenXStats);
const bedwarsPlayers = createPlayers(200, bedwarsStats);
const euPlayers = createPlayers(150, euStats);
const FFAakPlayers = createPlayers(150, ffaAkStats);
const FFAlargePlayers = createPlayers(150, ffaLargeStats);
const FFAprimitivePlayers = createPlayers(150, ffaPrimitiveStats);
const FFAt2Players = createPlayers(150, ffaT2Stats);
const FFAwallsPlayers = createPlayers(20, ffaWallsStats);
const GunGamePlayers = createPlayers(50, gunGameStats);
const ScrimsPlayers = createPlayers(160, scrimsStats);

const headersMap: Record<string, string[]> = {
    "10X Players": [
        "PLAYER",
        "PRIME",
        "PLAYTIME",
        "KILLS",
        "DEATHS",
        "KDR",
        "MAZEWON",
        "MAZEKILLS",
        "ROAMSWON",
        "ROAMSKILLS",
        "DAMAGE",
    ],
    Bedwars: [
        "PLAYER",
        "PRIME",
        "ELO",
        "TIME PLAYED",
        "WINS",
        "DEFEATS",
        "KILLS",
        "DEATHS",
        "KDR",
        "ASSISTS",
        "DAMAGES",
    ],
    "EU RustFortress - Players": [
        "PLAYER",
        "PRIME",
        "PLAYTIME",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGE",
    ],
    "FFA AK 47": [
        "PLAYER",
        "PRIME",
        "WINS",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    "FFA Large": ["PLAYER", "PRIME", "TIME PLAYED", "KILLS", "DEATHS", "KDR", "DAMAGES", "ASSISTS"],
    "FFA Primitive": [
        "PLAYER",
        "PRIME",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    "FFA T2": [
        "PLAYER",
        "PRIME",
        "WINS",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    "FFA Walls": [
        "PLAYER",
        "PRIME",
        "WINS",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    GunGame: [
        "PLAYER",
        "PRIME",
        "WINS",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    Scrims: [
        "PLAYER",
        "PRIME",
        "ELO",
        "TIME PLAYED",
        "WINS",
        "DEFEATS",
        "KILLS",
        "DEATHS",
        "KDR",
        "ROUND WINS",
        "ROUND DEFEATS",
        "ASSISTS",
        "DAMAGES",
    ],
};

export default function Leaderboard() {
    const [activeBtn, setActiveBtn] = useState<string>("10X Players");
    const [isOpen, setIsOpen] = useState(false);
    const [typesIsOpen, setTypesIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [loading, setLoading] = useState(true);

    const searchInputRef = useRef<HTMLInputElement>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const playersPerPage = 12;

    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const tab = searchParams.get("tab");
        if (tab && tab !== activeBtn) {
            setActiveBtn(tab);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams]);

    useEffect(() => {
        function handleResize() {
            setIsMobile(window.innerWidth <= 850);
        }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleTabChange = (tab: string) => {
        setActiveBtn(tab);
        const params = new URLSearchParams(window.location.search);
        params.set("tab", tab);
        router.replace(`?${params.toString()}`);
    };

    const toggleDropdown = () => setIsOpen((p) => !p);
    const toggleTypesDropdown = () => setTypesIsOpen((p) => !p);

    const playersMap: Record<string, Player[]> = {
        "10X Players": tenXPlayers,
        Bedwars: bedwarsPlayers,
        "EU RustFortress - Players": euPlayers,
        "FFA AK 47": FFAakPlayers,
        "FFA Large": FFAlargePlayers,
        "FFA Primitive": FFAprimitivePlayers,
        "FFA T2": FFAt2Players,
        "FFA Walls": FFAwallsPlayers,
        GunGame: GunGamePlayers,
        Scrims: ScrimsPlayers,
    };

    const selectedPlayers = playersMap[activeBtn] || [];
    const totalPages = Math.ceil(selectedPlayers.length / playersPerPage);
    const indexOfLastPlayer = currentPage * playersPerPage;
    const indexOfFirstPlayer = indexOfLastPlayer - playersPerPage;
    const currentPlayers = selectedPlayers.slice(indexOfFirstPlayer, indexOfLastPlayer);

    useEffect(() => {
        setCurrentPage(1);
    }, [activeBtn]);

    function getPageNumbers(currentPage: number, totalPages: number) {
        const delta = 2;
        const range: (number | string)[] = [];
        const rangeWithDots: (number | string)[] = [];
        let l: number | undefined;

        for (let i = 1; i <= totalPages; i++) {
            if (
                i === 1 ||
                i === totalPages ||
                (i >= currentPage - delta && i <= currentPage + delta)
            ) {
                range.push(i);
            }
        }

        for (const i of range) {
            if (l !== undefined) {
                if (Number(i) - l === 2) {
                    rangeWithDots.push(l + 1);
                } else if (Number(i) - l !== 1) {
                    rangeWithDots.push("...");
                }
            }
            rangeWithDots.push(i);
            l = Number(i);
        }
        return rangeWithDots;
    }

    const pageNumbers = getPageNumbers(currentPage, totalPages);
    const headers = headersMap[activeBtn] || headersMap["10X Players"];

    return (
        <div className="leaderboardContainer">
            <h1 className="leaderboardHeader">Leaderboard</h1>
            <div className="leaderboardMiniContainer">
                <div
                    className={`leaderboard ${
                        activeBtn === "Bedwars" || activeBtn === "EU RustFortress - Players"
                            ? "leaderboardWidth"
                            : ""
                    }`}
                >
                    <div className="leaderboardFilter">
                        <div className="leaderboardFilterUp">
                            {isMobile ? (
                                <div className="navWrapper leaderboardDropdown">
                                    <button
                                        className={`scheduleGamemodes ${typesIsOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                                        onClick={toggleTypesDropdown}
                                    >
                                        <span>{activeBtn}</span>
                                        <div
                                            style={{
                                                transition: "0.3s",
                                                transform: typesIsOpen
                                                    ? "rotate(180deg)"
                                                    : "rotate(0deg)",
                                                transformOrigin: "50% 50%",
                                            }}
                                            className="baseIconSize"
                                        >
                                            <ArrowDownIcon />
                                        </div>
                                    </button>

                                    {typesIsOpen && (
                                        <div className="navDropdown scheduleDropdown">
                                            {Object.keys(playersMap).map((btn) => (
                                                <button
                                                    key={btn}
                                                    className={`navDropdownBtn ${activeBtn === btn ? "active" : ""}`}
                                                    onClick={() => {
                                                        handleTabChange(btn);
                                                        toggleTypesDropdown();
                                                    }}
                                                >
                                                    {btn}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="resultsSettingsType">
                                    {Object.keys(playersMap).map((btn) => (
                                        <button
                                            key={btn}
                                            className={`resultsSettingsTypeBtn ${activeBtn === btn ? "active" : ""}`}
                                            onClick={() => handleTabChange(btn)}
                                        >
                                            {btn}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="navWrapper leaderboardDropdown leaderboardGamemodesDropdown">
                                <button
                                    className={`scheduleGamemodes leaderboardGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                                    onClick={toggleDropdown}
                                >
                                    <span>59 season</span>
                                    <div
                                        style={{
                                            transition: "0.3s",
                                            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                            transformOrigin: "50% 50%",
                                        }}
                                        className="baseIconSize"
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
                        {isMobile ? (
                            loading ? (
                                <Skeleton className="leaderboardResultSkeleton" />
                            ) : (
                                <ModeTableMobile
                                    headers={headers}
                                    currentPlayers={currentPlayers}
                                />
                            )
                        ) : loading ? (
                            <Skeleton className="leaderboardResultSkeleton" />
                        ) : (
                            <ModeTable headers={headers} currentPlayers={currentPlayers} />
                        )}
                    </div>
                    {loading ? (
                        <Skeleton className="leaderboardSwitchPagesSkeleton" />
                    ) : (
                        <div className="leaderboardSwitchPages">
                            {pageNumbers.map((page, i) =>
                                page === "..." ? (
                                    <div
                                        key={i}
                                        className="leaderboardSwitchPage leaderboardSwitchPageDots"
                                    >
                                        ...
                                    </div>
                                ) : (
                                    <div
                                        key={i}
                                        className={`leaderboardSwitchPage ${currentPage === page ? "leaderboardSwitchPageActive" : ""}`}
                                        onClick={() => setCurrentPage(Number(page))}
                                    >
                                        {page}
                                    </div>
                                ),
                            )}
                        </div>
                    )}
                </div>

                {activeBtn !== "Bedwars" && activeBtn !== "EU RustFortress - Players" && (
                    <div className="leaderboardPrimeWrapper">
                        {loading ? (
                            <Skeleton className="leaderboardPrimeSkeleton" />
                        ) : (
                            <div className="leaderboardPrime">
                                <div className="leaderboardPrimeHead">
                                    <div className="leaderboardPrimePriceContainer">
                                        <h3 className="leaderboardPrimePriceHeader">ALLOCATION:</h3>
                                        <h3 className="leaderboardPrimePriceHeader leaderboardPrimePrice">
                                            250€
                                        </h3>
                                    </div>
                                    <button className="leaderboardPrimeHeadBtn">
                                        <span>Become Prime </span>
                                    </button>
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
                                        <span className="leaderboardPrimeOptionName">
                                            {option.name}
                                        </span>
                                        <div className="leaderboardPrimeOptionPrice">
                                            {option.price}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function ModeTable({ headers, currentPlayers }: { headers: string[]; currentPlayers: Player[] }) {
    return (
        <>
            <div className="leaderboardResultsStatsContainer">
                <div className="leaderboardResultsNum">#</div>
                <div className="leaderboardResultsStatsNames">
                    {headers.map((h) => {
                        if (h === "PLAYER")
                            return (
                                <div key={h} className="leaderboardResultsPlayer">
                                    PLAYER
                                </div>
                            );
                        if (h === "PRIME")
                            return (
                                <div key={h} className="leaderboardResultsPrime">
                                    PRIME
                                </div>
                            );
                        return (
                            <div key={h} className="leaderboardResultsStat">
                                {h}
                            </div>
                        );
                    })}
                </div>
            </div>
            {currentPlayers.map((player) => (
                <div className="leaderboardResultsStatsContainer" key={player.id}>
                    <div
                        className={`leaderboardResultsNum ${player.id === 1 ? "leaderboardFirstPlaceNum" : ""}`}
                    >
                        {player.id}
                    </div>
                    <div
                        className={`leaderboardResultsStats ${
                            player.id === 1
                                ? "leaderboardFirstPlace"
                                : player.id === 2
                                  ? "leaderboardSecondPlace"
                                  : player.id === 3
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
        </>
    );
}

function ModeTableMobile({
    headers,
    currentPlayers,
}: {
    headers: string[];
    currentPlayers: Player[];
}) {
    const progressRefs = useRef<Map<number, HTMLDivElement>>(new Map());

    const handleScroll = (playerId: number, e: React.UIEvent<HTMLDivElement>) => {
        const el = e.currentTarget;
        const progressFill = progressRefs.current.get(playerId);
        if (progressFill) {
            const progress = el.scrollLeft / (el.scrollWidth - el.clientWidth);
            progressFill.style.width = `${progress * 100}%`;
        }
    };

    return (
        <>
            {currentPlayers.map((player) => (
                <div className="leaderboardResultsStatsContainer" key={player.id}>
                    <div
                        className={`leaderboardResultsNum ${player.id === 1 ? "leaderboardFirstPlaceNum" : ""}`}
                    >
                        {player.id}
                    </div>
                    <div
                        className={`leaderboardUserMobile ${
                            player.id === 1
                                ? "leaderboardFirstPlace"
                                : player.id === 2
                                  ? "leaderboardSecondPlace"
                                  : player.id === 3
                                    ? "leaderboardThirdPlace"
                                    : ""
                        }`}
                    >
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
                            <div className="leaderboardResultsPrime">
                                {player.isPrime && (
                                    <div className="leaderboardResultsPrimeCard">
                                        <LogoIcon />
                                        <span>PRIME</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div
                            className="leaderboardUserStats"
                            onScroll={(e) => handleScroll(player.id, e)}
                            style={{ overflowX: "auto" }}
                        >
                            {headers
                                .filter((h) => h !== "PLAYER" && h !== "PRIME")
                                .map((h, index) => (
                                    <div className="leaderboardUserStat" key={h}>
                                        <div className="leaderboardUserStatsName">{h}</div>
                                        <div className="leaderboardUserStatsResult">
                                            {player.stats[index]}
                                        </div>
                                    </div>
                                ))}
                        </div>

                        <div className="leaderboardUserStatProgress">
                            <div
                                className="leaderboardUserStatProgressFill"
                                ref={(el) => {
                                    if (el) progressRefs.current.set(player.id, el);
                                }}
                            ></div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}
