import type { ServerJoinProps } from "./../types";
import Image from "next/image";

export default function JoinButton({ currentPlayers, maxPlayers, flag, name }: ServerJoinProps) {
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
