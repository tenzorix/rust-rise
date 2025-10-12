import Schedule from "@/components/app/schedule/schedule";
import styles from "@/components/app/schedule/schedule.module.scss";

export default function SchedulePage() {
    return (
        <div className={styles.schedulePage}>
            <Schedule />
        </div>
    );
}
