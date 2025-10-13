"use client";

import { Skeleton } from "../skeleton";
import type { LeaderboardTableProps } from "./../types";
import { LeaderboardTableDesktop } from "./leaderboard-table-desktop";
import { LeaderboardTableMobile } from "./leaderboard-table-mobile";

import styles from "./../../../../public/shared/styles/leaderboard.module.scss";

export default function LeaderboardTable({
    headers,
    currentPlayers,
    isMobile,
    loading,
}: LeaderboardTableProps) {
    return (
        <div className="leaderboardResults">
            {loading ? (
                <Skeleton className={styles.leaderboardResultSkeleton} />
            ) : isMobile ? (
                <LeaderboardTableMobile headers={headers} currentPlayers={currentPlayers} />
            ) : (
                <LeaderboardTableDesktop headers={headers} currentPlayers={currentPlayers} />
            )}
        </div>
    );
}
