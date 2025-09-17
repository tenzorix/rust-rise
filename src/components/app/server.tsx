import Image from "next/image";
import Link from "next/link";

import DiscordIcon from "~/discord";
import GiShopIcon from "~/giShop";
import LiveIcon from "~/live";

interface ServerProps {
    name: string;
    description: string;
    playersOnline: number;
    discordUrl: string;
    storeUrl: string;
    image: string;
    joins: JoinProps[];
}

interface JoinProps {
    currentPlayers: number;
    maxPlayers: number;
    flag: string;
    name: string;
}

export default function Server({
    name,
    description,
    playersOnline,
    discordUrl,
    storeUrl,
    image,
    joins,
}: ServerProps) {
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
                {joins.map((join, index) => (
                    <Join key={index} {...join} />
                ))}
            </div>

            <div className="serverImgWrapper">
                <Image
                    src={image}
                    width={1000}
                    height={1000}
                    className="serverImg"
                    alt="serverImg"
                />
                <div className="serverImgGradient"></div>
            </div>
        </div>
    );
}

function Join({ currentPlayers, maxPlayers, flag, name }: JoinProps) {
    const fillPercent = Math.min((currentPlayers / maxPlayers) * 100, 100);

    return (
        <div className="joinContainer">
            <div className="joinImgContainer">
                <Image src={flag} width={100} height={100} alt="flag" className="joinImg" />
            </div>
            <div className="joinInfo">
                <span>{name}</span>
                <div className="joinWorkload">
                    <div className="joinWorkloadFill" style={{ width: `${fillPercent}%` }}></div>
                    <div className="joinWorkloadText">
                        {currentPlayers}/{maxPlayers}
                    </div>
                </div>
            </div>
            <button className="joinBtn">
                <span>Join</span>
            </button>
        </div>
    );
}
