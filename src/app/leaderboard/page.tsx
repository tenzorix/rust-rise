import Leaderboard from "@/components/app/leaderboard/leaderboard";
import styles from "@/components/app/leaderboard/leaderboard.module.scss";

export default function LeaderboardPage() {
    return (
        <div className={styles.leaderboardPage}>
            <Leaderboard />
        </div>
    );
}
