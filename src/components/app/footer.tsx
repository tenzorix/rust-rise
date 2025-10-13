"use client";

import { useState } from "react";

import { ApplicationPopups } from "./header/header-application-popups";
import Image from "next/image";
import Link from "next/link";

import Subtract from "~/subtract";

type FooterItem = {
    label: string;
    href: string;
    key?: string;
};

type LeaderboardItem = {
    label: string;
    tab: string;
};

const RUST_RISE_ITEMS: FooterItem[] = [
    { label: "Trade", href: "/trade" },
    { label: "Base Browser", href: "/base-browser" },
    { label: "Servers", href: "/servers" },
    { label: "Store", href: "/store" },
    { label: "Schedule", href: "/schedule" },
];

const APPLICATION_ITEMS: FooterItem[] = [
    { label: "Job Application", href: "/application/job", key: "job" },
    { label: "Staff Application", href: "/application/staff", key: "staff" },
];

const LEADERBOARD_ITEMS: LeaderboardItem[] = [
    { label: "10X Player", tab: "10X+Players" },
    { label: "Bedwars", tab: "Bedwars" },
    { label: "EU Rust Fortress - Players", tab: "EU+RustFortress+-+Players" },
    { label: "FFA AK47", tab: "FFA+AK+47" },
    { label: "FFA Large", tab: "FFA+Large" },
    { label: "FFA Primitive", tab: "FFA+Primitive" },
    { label: "FFA T2", tab: "FFA+T2" },
    { label: "FFA Walls", tab: "FFA+Walls" },
    { label: "GunGame", tab: "GunGame" },
    { label: "Scrims", tab: "Scrims" },
];

const chunkArray = <T,>(arr: T[], size: number): T[][] =>
    arr.reduce<T[][]>((acc, _, i) => (i % size ? acc : [...acc, arr.slice(i, i + size)]), []);

export default function Footer() {
    const [jobApplicationPopupOpen, setJobApplicationPopupOpen] = useState(false);
    const [staffApplicationPopupOpen, setStaffApplicationPopupOpen] = useState(false);
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupText, setPopupText] = useState("");
    const leaderboardChunks = chunkArray(LEADERBOARD_ITEMS, 5);
    const handleApplicationAction = (key: string) => {
        if (key === "job") {
            setJobApplicationPopupOpen(true);
        } else {
            setStaffApplicationPopupOpen(true);
        }
    };

    return (
        <>
            <div className="footerContainer">
                <footer className="footer">
                    <div className="subtractLeftFooter">
                        <Subtract />
                    </div>
                    <div className="subtractRightFooter">
                        <Subtract />
                    </div>
                    <div className="footerContent">
                        <div className="footerInfoContainer">
                            <Link href="/" className="logoFooter">
                                <Image
                                    width={1000}
                                    height={1000}
                                    src="/assets/img/logoFooter.png"
                                    alt="logo"
                                    className="logoFooter"
                                />
                            </Link>
                            <div className="footerInfo">
                                <span>
                                    © 2025 Rust Rise
                                    <br />
                                    ALL RIGHTS RESERVED.
                                </span>
                                <Link href="/" className="footerInfoText">
                                    Privacy Policy
                                </Link>
                            </div>
                        </div>

                        <div className="footerLinksContainer">
                            <div className="footerLinks">
                                <span className="footerLinksHeader">RUST RISE</span>
                                {RUST_RISE_ITEMS.map(({ label, href }) => (
                                    <Link key={href} href={href} className="footerLink">
                                        {label}
                                    </Link>
                                ))}
                            </div>

                            <div className="footerLinks">
                                <span className="footerLinksHeader">Application</span>
                                {APPLICATION_ITEMS.map(({ label, href, key }) => (
                                    <button
                                        key={href}
                                        className="footerLink"
                                        onClick={() => {
                                            handleApplicationAction(key ?? "");
                                        }}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>

                            {leaderboardChunks.map((chunk, idx) => (
                                <div className="footerLinks" key={idx}>
                                    <span
                                        className={`footerLinksHeader ${
                                            idx > 0 ? "footerLinksHeaderHide" : ""
                                        }`}
                                    >
                                        LEADERBOARD
                                    </span>
                                    {chunk.map(({ label, tab }) => (
                                        <Link
                                            key={tab}
                                            href={`/leaderboard?tab=${tab}`}
                                            className="footerLink"
                                        >
                                            {label}
                                        </Link>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </footer>
            </div>
            <ApplicationPopups
                // TODO: очень много пропсов, необходимо оптимизировать
                jobApplicationOpen={jobApplicationPopupOpen}
                onCloseJobApplication={() => setJobApplicationPopupOpen(false)}
                staffApplicationOpen={staffApplicationPopupOpen}
                onCloseStaffApplication={() => setStaffApplicationPopupOpen(false)}
                confirmOpen={popupOpen}
                confirmText={popupText}
                onCloseConfirm={() => setPopupOpen(false)}
            />
        </>
    );
}
