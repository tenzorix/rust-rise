"use client";

import type { UIEvent } from "react";
import { useRef } from "react";

import { Skeleton } from "../skeleton";
import type { LeaderboardPlayer } from "./../types";
import Image from "next/image";

import LogoIcon from "~/logo";

import styles from "./../../../../public/shared/styles/leaderboard.module.scss";

export type LeaderboardTableProps = {
    headers: string[];
    currentPlayers: LeaderboardPlayer[];
    isMobile: boolean;
    loading: boolean;
};

export default function LeaderboardTable({
    headers,
    currentPlayers,
    isMobile,
    loading,
}: LeaderboardTableProps) {
    return (
        <div className="leaderboardResults">
            {isMobile ? (
                loading ? (
                    <Skeleton className={styles.leaderboardResultSkeleton} />
                ) : (
                    <ModeTableMobile headers={headers} currentPlayers={currentPlayers} />
                )
            ) : loading ? (
                <Skeleton className={styles.leaderboardResultSkeleton} />
            ) : (
                <ModeTable headers={headers} currentPlayers={currentPlayers} />
            )}
        </div>
    );
}

function ModeTable({
    headers,
    currentPlayers,
}: {
    headers: string[];
    currentPlayers: LeaderboardPlayer[];
}) {
    const dataHeaders = headers.filter((header) => header !== "PLAYER" && header !== "PRIME");

    return (
        <>
            <div className="leaderboardResultsStatsContainer">
                <div className="leaderboardResultsNum">#</div>
                <div className="leaderboardResultsStatsNames">
                    {headers.map((header) => {
                        if (header === "PLAYER")
                            return (
                                <div key={header} className={styles.leaderboardResultsPlayer}>
                                    PLAYER
                                </div>
                            );
                        if (header === "PRIME")
                            return (
                                <div key={header} className={styles.leaderboardResultsPrime}>
                                    PRIME
                                </div>
                            );
                        return (
                            <div key={header} className="leaderboardResultsStat">
                                {header}
                            </div>
                        );
                    })}
                </div>
            </div>
            {currentPlayers.map((player) => (
                <div className="leaderboardResultsStatsContainer" key={player.id}>
                    <div
                        className={[
                            "leaderboardResultsNum",
                            player.id === 1 ? styles.leaderboardFirstPlaceNum : "",
                        ]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        {player.id}
                    </div>
                    <div
                        className={[
                            "leaderboardResultsStats",
                            player.id === 1
                                ? styles.leaderboardFirstPlace
                                : player.id === 2
                                  ? styles.leaderboardSecondPlace
                                  : player.id === 3
                                    ? styles.leaderboardThirdPlace
                                    : "",
                        ]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        <div className={styles.leaderboardResultsPlayer}>
                            <div className={`baseUser ${styles.leaderboardUser}`}>
                                <div
                                    className={`baseUserPhoto ${styles.leaderboardUserImgContainer}`}
                                >
                                    <Image
                                        src={player.img}
                                        width={100}
                                        height={100}
                                        alt="user"
                                        className={styles.leaderboardUserImg}
                                    />
                                </div>
                                <span>{player.name}</span>
                            </div>
                        </div>

                        <div className={styles.leaderboardResultsPrime}>
                            {player.isPrime && (
                                <div className="leaderboardResultsPrimeCard">
                                    <LogoIcon />
                                    <span>PRIME</span>
                                </div>
                            )}
                        </div>

                        {dataHeaders.map((headerLabel, index) => (
                            <div
                                className="leaderboardResultsStat"
                                key={`${player.id}-${headerLabel}`}
                            >
                                {player.stats[index]}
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
    currentPlayers: LeaderboardPlayer[];
}) {
    const progressRefs = useRef<Map<number, HTMLDivElement>>(new Map());
    const dataHeaders = headers.filter((header) => header !== "PLAYER" && header !== "PRIME");

    const handleScroll = (playerId: number, event: UIEvent<HTMLDivElement>) => {
        const element = event.currentTarget;
        const progressFill = progressRefs.current.get(playerId);
        if (progressFill) {
            const progress = element.scrollLeft / (element.scrollWidth - element.clientWidth);
            progressFill.style.width = `${progress * 100}%`;
        }
    };

    return (
        <>
            {currentPlayers.map((player) => (
                <div className="leaderboardResultsStatsContainer" key={player.id}>
                    <div
                        className={[
                            "leaderboardResultsNum",
                            player.id === 1 ? styles.leaderboardFirstPlaceNum : "",
                        ]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        {player.id}
                    </div>
                    <div
                        className={[
                            styles.leaderboardUserMobile,
                            player.id === 1
                                ? styles.leaderboardFirstPlace
                                : player.id === 2
                                  ? styles.leaderboardSecondPlace
                                  : player.id === 3
                                    ? styles.leaderboardThirdPlace
                                    : "",
                        ]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        <div className={`baseUser ${styles.leaderboardUser}`}>
                            <div className={`baseUserPhoto ${styles.leaderboardUserImgContainer}`}>
                                <Image
                                    src={player.img}
                                    width={100}
                                    height={100}
                                    alt="user"
                                    className={styles.leaderboardUserImg}
                                />
                            </div>
                            <span>{player.name}</span>
                            <div className={styles.leaderboardResultsPrime}>
                                {player.isPrime && (
                                    <div className="leaderboardResultsPrimeCard">
                                        <LogoIcon />
                                        <span>PRIME</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div
                            className={styles.leaderboardUserStats}
                            onScroll={(event) => handleScroll(player.id, event)}
                            style={{ overflowX: "auto" }}
                        >
                            {dataHeaders.map((headerLabel, index) => (
                                <div className={styles.leaderboardUserStat} key={headerLabel}>
                                    <div className={styles.leaderboardUserStatsName}>
                                        {headerLabel}
                                    </div>
                                    <div className={styles.leaderboardUserStatsResult}>
                                        {player.stats[index]}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.leaderboardUserStatProgress}>
                            <div
                                className={styles.leaderboardUserStatProgressFill}
                                ref={(element) => {
                                    if (element) progressRefs.current.set(player.id, element);
                                }}
                            ></div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}

// TODO: много строк кода, нужно оптимизировать
