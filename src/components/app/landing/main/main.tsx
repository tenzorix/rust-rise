"use client";

import MainBackground from "./main-background";
import Link from "next/link";

import { MAIN_CONSTANTS } from "@/constants/main";

const { links } = MAIN_CONSTANTS;

export default function Main() {
    return (
        <div className="mainContainer">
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
