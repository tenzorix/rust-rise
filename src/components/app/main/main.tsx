"use client";

import { useEffect, useRef } from "react";

import Link from "next/link";

import { gsap } from "gsap";

import { usePreloader } from "@/store/use-preloader";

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
    const mainContentRef = useRef<HTMLDivElement | null>(null);
    const isLoaded = usePreloader((state) => state.isLoaded);

    useEffect(() => {
        if (isLoaded) {
            gsap.fromTo(
                mainContentRef.current,
                { y: "100vh" },
                { y: "0vh", duration: 2.5, ease: "power2.inOut", delay: 0.3 },
            );
        }
    }, [isLoaded]);

    return (
        <div className="mainContainer">
            <div className="mainContent" ref={mainContentRef}>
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
        </div>
    );
}
