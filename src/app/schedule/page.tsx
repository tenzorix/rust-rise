import Schedule from "@/components/app/schedule/schedule";

import styles from "../../../public/shared/styles/schedule.module.scss";

export default function SchedulePage() {
    return (
        <div className={styles.schedulePage}>
            <Schedule />
        </div>
    );
}
