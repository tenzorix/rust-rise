import { Suspense } from "react";

import Leaderboard from "@/components/app/leaderboard/leaderboard";

import styles from "../../../public/shared/styles/leaderboard.module.scss";

export default function LeaderboardPage() {
    return (
        <div className={styles.leaderboardPage}>
            <Suspense fallback={null}>
                <Leaderboard />
            </Suspense>
        </div>
    );
}
