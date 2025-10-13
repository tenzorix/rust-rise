"use client";

import { useCallback, useMemo, useState } from "react";

import { ApplicationPopups } from "./header/header-application-popups";
import Image from "next/image";
import Link from "next/link";

import { FOOTER_CONSTANTS } from "@/constants/footer";

import Subtract from "~/subtract";

const chunkArray = <T,>(arr: T[], size: number): T[][] =>
    arr.reduce<T[][]>((acc, _, i) => (i % size ? acc : [...acc, arr.slice(i, i + size)]), []);

export default function Footer() {
    const [jobApplicationPopupOpen, setJobApplicationPopupOpen] = useState(false);
    const [staffApplicationPopupOpen, setStaffApplicationPopupOpen] = useState(false);
    const [popupOpen, setPopupOpen] = useState(false);
    const { rustRiseItems, applicationItems, leaderboardItems } = FOOTER_CONSTANTS;
    const leaderboardChunks = chunkArray(leaderboardItems, 5);
    const handleCloseJobApplication = useCallback(() => setJobApplicationPopupOpen(false), []);
    const handleCloseStaffApplication = useCallback(() => setStaffApplicationPopupOpen(false), []);
    const handleCloseConfirm = useCallback(() => setPopupOpen(false), []);
    const applicationPopups = useMemo(
        () => ({
            job: {
                open: jobApplicationPopupOpen,
                onClose: handleCloseJobApplication,
            },
            staff: {
                open: staffApplicationPopupOpen,
                onClose: handleCloseStaffApplication,
            },
            confirm: {
                open: popupOpen,
                text: "",
                onClose: handleCloseConfirm,
            },
        }),
        [
            jobApplicationPopupOpen,
            staffApplicationPopupOpen,
            popupOpen,
            handleCloseJobApplication,
            handleCloseStaffApplication,
            handleCloseConfirm,
        ],
    );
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
                                {rustRiseItems.map(({ label, href }) => (
                                    <Link key={href} href={href} className="footerLink">
                                        {label}
                                    </Link>
                                ))}
                            </div>

                            <div className="footerLinks">
                                <span className="footerLinksHeader">Application</span>
                                {applicationItems.map(({ label, href, key }) => (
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
            <ApplicationPopups popups={applicationPopups} />
        </>
    );
}
