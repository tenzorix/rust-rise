"use client";

import { type UIEvent, useRef } from "react";

import type { LeaderboardPlayer } from "./../types";
import Image from "next/image";

import LogoIcon from "~/logo";

import styles from "./../../../../public/shared/styles/leaderboard.module.scss";

type LeaderboardTableMobileProps = {
    headers: string[];
    currentPlayers: LeaderboardPlayer[];
};

export function LeaderboardTableMobile({ headers, currentPlayers }: LeaderboardTableMobileProps) {
    const progressRefs = useRef<Map<number, HTMLDivElement>>(new Map());
    const dataHeaders = headers.filter((header) => header !== "PLAYER" && header !== "PRIME");

    const handleScroll = (playerId: number, event: UIEvent<HTMLDivElement>) => {
        const element = event.currentTarget;
        const progressFill = progressRefs.current.get(playerId);
        if (!progressFill) return;

        const progress = element.scrollLeft / (element.scrollWidth - element.clientWidth || 1);
        progressFill.style.width = `${progress * 100}%`;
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
                            />
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}
