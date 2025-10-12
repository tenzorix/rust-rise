import type { ServerCardProps } from "./../types";
import JoinButton from "./join-button";
import Image from "next/image";
import Link from "next/link";

import DiscordIcon from "~/discord";
import GiShopIcon from "~/giShop";
import LiveIcon from "~/live";

import styles from "../../../../public/shared/styles/servers.module.scss";

type ServerProps = ServerCardProps;

export default function Server({ name, description, playersOnline, image, joins }: ServerProps) {
    return (
        <div className={styles.serverContainer}>
            <div className={styles.serverInfoContainer}>
                <div className={styles.serverInfo}>
                    <div className={styles.serverInfoContainer}>
                        <h2 className={styles.serverName}>{name}</h2>
                        <div className={styles.serverLive}>
                            <LiveIcon />
                            <span>{playersOnline} players online</span>
                        </div>
                    </div>
                    <p className={styles.serverText}>{description}</p>
                </div>
                <div className={styles.serverLinks}>
                    <a
                        href="#"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.serverLink}
                    >
                        <DiscordIcon className="baseIconSize" />
                        <span>Discord</span>
                    </a>
                    <Link href="/store" className={styles.serverLink}>
                        <GiShopIcon color="white" />
                        <span>Store</span>
                    </Link>
                </div>
            </div>

            <div className={styles.serverJoinContainer}>
                {joins.map((join) => (
                    <JoinButton key={join.id} {...join} />
                ))}
            </div>

            <div className="serverImgWrapper">
                <Image src={image} width={1000} height={1000} className="serverImg" alt="server" />
                <div className="serverImgGradient"></div>
            </div>
        </div>
    );
}
