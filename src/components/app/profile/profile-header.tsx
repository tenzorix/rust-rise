"use client";

import Image from "next/image";

import LogoIcon from "~/logo";
import SteamIcon from "~/steam";
import VerifiedIcon from "~/verified";

type ProfileHeaderProps = {
    avatarSrc: string;
    userName: string;
    userId: string;
};

export default function ProfileHeader({ avatarSrc, userName, userId }: ProfileHeaderProps) {
    return (
        <div className="profileNavInfoContainer">
            <div className="profileNavInfo">
                <div className="profileImgContainer">
                    <Image
                        src={avatarSrc}
                        width={200}
                        height={200}
                        className="profileImg"
                        alt="user"
                    />
                </div>
                <div className="profileNavContentContainer">
                    <div className="profileNavContent">
                        <span className="profileNavContentName">{userName}</span>
                        <VerifiedIcon />
                        <SteamIcon className="baseIconSize" />
                        <div className="leaderboardResultsPrimeCard">
                            <LogoIcon />
                            <span>PRIME</span>
                        </div>
                    </div>
                    <span className="profileId">{userId}</span>
                </div>
            </div>
            <div className="profileNavInfoBorder"></div>
        </div>
    );
}
