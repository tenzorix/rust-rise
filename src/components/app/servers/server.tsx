import type { ServerCardProps } from "./../types";
import JoinButton from "./join-button";
import Image from "next/image";
import Link from "next/link";

import DiscordIcon from "~/discord";
import GiShopIcon from "~/giShop";
import LiveIcon from "~/live";

type ServerProps = ServerCardProps;

export default function Server({ name, description, playersOnline, image, joins }: ServerProps) {
    return (
        <div className="serverContainer">
            <div className="serverInfoContainer">
                <div className="serverInfo">
                    <div className="serverInfoContainer">
                        <h2 className="serverName">{name}</h2>
                        <div className="serverLive">
                            <LiveIcon />
                            <span>{playersOnline} players online</span>
                        </div>
                    </div>
                    <p className="serverText">{description}</p>
                </div>
                <div className="serverLinks">
                    <a href="#" target="_blank" rel="noopener noreferrer" className="serverLink">
                        <DiscordIcon className="baseIconSize" />
                        <span>Discord</span>
                    </a>
                    <Link href="/store" className="serverLink">
                        <GiShopIcon color="white" />
                        <span>Store</span>
                    </Link>
                </div>
            </div>

            <div className="serverJoinContainer">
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
