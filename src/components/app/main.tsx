"use client";

import { useEffect, useRef } from "react";

import Link from "next/link";

import { gsap } from "gsap";

import { usePreloader } from "@/store/use-preloader";

import DiscordIcon from "~/discord";
import GiShopIcon from "~/giShop";
import SteamIcon from "~/steam";
import TwitterIcon from "~/twitter";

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
                    <Link href={"/store"} className="mainLinksBtn">
                        <GiShopIcon color="#fff" />
                        <span className="mainLinksText">Store</span>
                    </Link>
                    <Link
                        href={"https://discord.com/"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mainLink"
                    >
                        <DiscordIcon />
                    </Link>
                    <Link
                        href={"https://x.com/"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mainLink"
                    >
                        <TwitterIcon />
                    </Link>
                    <Link
                        href={"https://store.steampowered.com"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mainLink"
                    >
                        <SteamIcon />
                    </Link>
                </div>
            </div>
        </div>
    );
}
