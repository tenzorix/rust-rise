"use client";

import { Skeleton } from "../skeleton";

import styles from "./../../../../public/shared/styles/leaderboard.module.scss";

type LeaderboardPaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    loading: boolean;
};

export default function LeaderboardPagination({
    currentPage,
    totalPages,
    onPageChange,
    loading,
}: LeaderboardPaginationProps) {
    if (loading) {
        return <Skeleton className={styles.leaderboardSwitchPagesSkeleton} />;
    }

    if (totalPages <= 1) {
        return null;
    }

    const pageNumbers = getPageNumbers(currentPage, totalPages);

    return (
        <div className={styles.leaderboardSwitchPages}>
            {pageNumbers.map((page, index) => {
                if (page === "...") {
                    const prev = pageNumbers[index - 1];
                    const next = pageNumbers[index + 1];
                    const prevLabel = typeof prev === "number" ? prev : "start";
                    const nextLabel = typeof next === "number" ? next : "end";

                    return (
                        <div
                            key={`ellipsis-${prevLabel}-${nextLabel}`}
                            className={`${styles.leaderboardSwitchPage} ${styles.leaderboardSwitchPageDots}`}
                        >
                            ...
                        </div>
                    );
                }

                return (
                    <div
                        key={`page-${page}`}
                        className={`${styles.leaderboardSwitchPage} ${
                            currentPage === page ? styles.leaderboardSwitchPageActive : ""
                        }`}
                        onClick={() => onPageChange(Number(page))}
                    >
                        {page}
                    </div>
                );
            })}
        </div>
    );
}

function getPageNumbers(currentPage: number, totalPages: number) {
    const delta = 2;
    const range: (number | string)[] = [];
    const rangeWithDots: (number | string)[] = [];
    let last: number | undefined;

    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
            range.push(i);
        }
    }

    for (const value of range) {
        if (last !== undefined) {
            if (Number(value) - last === 2) {
                rangeWithDots.push(last + 1);
            } else if (Number(value) - last !== 1) {
                rangeWithDots.push("...");
            }
        }
        rangeWithDots.push(value);
        last = Number(value);
    }

    return rangeWithDots;
}
