import type { LeaderboardPlayer } from "./../types";
import Image from "next/image";

import LogoIcon from "~/logo";

import styles from "./../../../../public/shared/styles/leaderboard.module.scss";

type LeaderboardTableDesktopProps = {
    headers: string[];
    currentPlayers: LeaderboardPlayer[];
};

export function LeaderboardTableDesktop({ headers, currentPlayers }: LeaderboardTableDesktopProps) {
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
