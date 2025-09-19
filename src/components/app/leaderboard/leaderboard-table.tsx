"use client";

import type { UIEvent } from "react";
import { useRef } from "react";

import { Skeleton } from "../skeleton";
import type { LeaderboardPlayer } from "./../types";
import Image from "next/image";

import LogoIcon from "~/logo";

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
                    <Skeleton className="leaderboardResultSkeleton" />
                ) : (
                    <ModeTableMobile headers={headers} currentPlayers={currentPlayers} />
                )
            ) : loading ? (
                <Skeleton className="leaderboardResultSkeleton" />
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
                                <div key={header} className="leaderboardResultsPlayer">
                                    PLAYER
                                </div>
                            );
                        if (header === "PRIME")
                            return (
                                <div key={header} className="leaderboardResultsPrime">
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
                            onScroll={(event) => handleScroll(player.id, event)}
                            style={{ overflowX: "auto" }}
                        >
                            {dataHeaders.map((headerLabel, index) => (
                                <div className="leaderboardUserStat" key={headerLabel}>
                                    <div className="leaderboardUserStatsName">{headerLabel}</div>
                                    <div className="leaderboardUserStatsResult">
                                        {player.stats[index]}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="leaderboardUserStatProgress">
                            <div
                                className="leaderboardUserStatProgressFill"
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
