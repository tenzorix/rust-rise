import type { ServerJoinProps } from "./../types";
import Image from "next/image";

import styles from "../../../../public/shared/styles/servers.module.scss";

export default function JoinButton({ currentPlayers, maxPlayers, flag, name }: ServerJoinProps) {
    const fillPercent = Math.min((currentPlayers / maxPlayers) * 100, 100);

    return (
        <div className={styles.joinContainer}>
            <div className={styles.joinImgContainer}>
                <Image src={flag} width={100} height={100} alt="flag" className={styles.joinImg} />
            </div>
            <div className={styles.joinInfo}>
                <span>{name}</span>
                <div className={styles.joinWorkload}>
                    <div
                        className={styles.joinWorkloadFill}
                        style={{ width: `${fillPercent}%` }}
                    ></div>
                    <div className={styles.joinWorkloadText}>
                        {currentPlayers}/{maxPlayers}
                    </div>
                </div>
            </div>
            <button className={styles.joinBtn}>
                <span>Join</span>
            </button>
        </div>
    );
}
