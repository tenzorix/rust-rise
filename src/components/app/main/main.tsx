"use client";

import MainBackground from "./main-background";
import MainCards from "./main-cards";
import Link from "next/link";

import DiscordIcon from "~/discord";
import GiShopIcon from "~/giShop";
import SteamIcon from "~/steam";
import TwitterIcon from "~/twitter";

const links = [
    {
        href: "/store",
        icon: <GiShopIcon color="#fff" />,
        className: "mainLinksBtn",
        label: "Store",
    },
    {
        href: "https://discord.com/",
        icon: <DiscordIcon />,
        className: "mainLink",
        target: "_blank" as const,
    },
    {
        href: "https://x.com/",
        icon: <TwitterIcon />,
        className: "mainLink",
        target: "_blank" as const,
    },
    {
        href: "https://store.steampowered.com",
        icon: <SteamIcon />,
        className: "mainLink",
        target: "_blank" as const,
    },
];

export default function Main() {
    return (
        <div className="mainContainer animation-block">
            <div className="mainContent">
                <h1 className="mainHeader">
                    Ready to play.
                    <br /> Always
                    <br /> reliable.
                </h1>

                <span className="mainText">Your All-in-One Survival Zone</span>

                <div className="mainLinks">
                    {links.map(({ href, icon, className, label, target }) => (
                        <Link
                            key={href}
                            href={href}
                            target={target}
                            rel={target === "_blank" ? "noopener noreferrer" : undefined}
                            className={className}
                        >
                            {icon}
                            {label && <span className="mainLinksText">{label}</span>}
                        </Link>
                    ))}
                </div>
            </div>
            <MainBackground />
        </div>
    );
}
