"use client";

import { useEffect, useState } from "react";

import LeaderboardFilter from "./leaderboard-filter";
import LeaderboardPagination from "./leaderboard-pagination";
import LeaderboardPrime from "./leaderboard-prime";
import LeaderboardTable from "./leaderboard-table";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

import { useResize } from "@/hooks/useResize";

import {
    leaderboardHeadersMap,
    leaderboardPlayersMap,
    leaderboardTabs,
} from "@/constants/leaderboard";

import styles from "./../../../../public/shared/styles/leaderboard.module.scss";

export default function Leaderboard() {
    const [activeBtn, setActiveBtn] = useState<string>("10X Players");
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const playersPerPage = 12;
    const [mounted, setMounted] = useState(false);

    const router = useRouter();
    const searchParams = useSearchParams();
    const { isMobile } = useResize();
    const safeIsMobile = mounted ? isMobile : false;

    useEffect(() => setMounted(true), []);

    useEffect(() => {
        const tab = searchParams.get("tab");
        if (tab && tab !== activeBtn) {
            setActiveBtn(tab);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams]);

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

    const selectedPlayers = leaderboardPlayersMap[activeBtn] || [];
    const totalPages = Math.ceil(selectedPlayers.length / playersPerPage);
    const indexOfLastPlayer = currentPage * playersPerPage;
    const indexOfFirstPlayer = indexOfLastPlayer - playersPerPage;
    const currentPlayers = selectedPlayers.slice(indexOfFirstPlayer, indexOfLastPlayer);

    useEffect(() => {
        setCurrentPage(1);
    }, [activeBtn]);
    const headers = leaderboardHeadersMap[activeBtn] || leaderboardHeadersMap["10X Players"];
    const tabs = leaderboardTabs;

    return (
        <div className={styles.leaderboardContainer}>
            <h1 className={styles.leaderboardHeader}>Leaderboard</h1>
            <div className={styles.leaderboardMiniContainer}>
                <div
                    className={[
                        styles.leaderboard,
                        activeBtn === "Bedwars" || activeBtn === "EU RustFortress - Players"
                            ? styles.leaderboardWidth
                            : "",
                    ]
                        .filter(Boolean)
                        .join(" ")}
                >
                    <LeaderboardFilter
                        tabs={tabs}
                        activeTab={activeBtn}
                        onTabChange={handleTabChange}
                        isMobile={safeIsMobile}
                    />

                    <LeaderboardTable
                        headers={headers}
                        currentPlayers={currentPlayers}
                        isMobile={isMobile}
                        loading={loading}
                    />

                    <LeaderboardPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                        loading={loading}
                    />
                </div>

                {activeBtn !== "Bedwars" && activeBtn !== "EU RustFortress - Players" && (
                    <LeaderboardPrime loading={loading} />
                )}
            </div>
        </div>
    );
}
