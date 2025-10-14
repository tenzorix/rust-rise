import { useEffect, useRef } from "react";

import type { HeaderNavigationProps } from "./../types";
import Link from "next/link";

import { HEADER_NAVIGATION_CONSTANTS } from "@/constants/header";

import ArrowDownIcon from "~/arrowDown";
import CaseIcon from "~/case";
import TrophyIcon from "~/trophy";

export function HeaderNavigation({ config }: HeaderNavigationProps) {
    const {
        device: { isMobile, menuOpen },
        dropdown: { desktop, mobile },
        actions: { isActive, openJobApplication, openStaffApplication, closeMobileMenu },
    } = config;

    const navRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!isMobile || !menuOpen) return;

        const handleDocClick = (e: MouseEvent) => {
            const navEl = navRef.current;
            if (!navEl) return;
            const target = e.target as Node;
            if (!navEl.contains(target)) {
                closeMobileMenu();
                mobile.reset();
            }
        };

        document.addEventListener("click", handleDocClick);
        return () => document.removeEventListener("click", handleDocClick);
    }, [isMobile, menuOpen, closeMobileMenu, mobile]);

    if (!menuOpen) return null;

    const { primaryLinks, applicationItems, leaderboardItems } = HEADER_NAVIGATION_CONSTANTS;

    const handleNavClick = () => {
        if (isMobile) {
            closeMobileMenu();
            mobile.reset();
        }
    };

    const handleDropdownToggle = (id: string) => {
        if (!isMobile) {
            desktop.toggle(id);
        } else {
            mobile.toggle(id);
        }
    };

    const isApplicationOpen = !isMobile && desktop.open === "application";
    const isLeaderboardOpen = !isMobile && desktop.open === "leaderboard";

    const isMobileApplicationOpen = isMobile && mobile.open === "application";
    const isMobileLeaderboardOpen = isMobile && mobile.open === "leaderboard";

    const handleApplicationAction = (key: string) => {
        if (key === "job") {
            openJobApplication();
        } else {
            openStaffApplication();
        }
    };

    return (
        <nav className="nav" ref={navRef}>
            {primaryLinks.map(({ href, label, icon }) => (
                <Link
                    key={href}
                    href={href}
                    className={`navBtn ${isActive(href) ? "navBtnActive navBtnActiveHeader" : ""}`}
                    onClick={handleNavClick}
                >
                    {icon}
                    <span className="navBtnText">{label}</span>
                </Link>
            ))}

            <div className="navWrapper navWrapperHeader">
                <button
                    className={`navBtn ${isActive("/application") ? "navBtnActive" : ""} ${
                        isMobile ? "navBtnSpace" : ""
                    }`}
                    onClick={() => handleDropdownToggle("application")}
                >
                    {isMobile ? (
                        <>
                            <div className="navBtnContentMobile">
                                <CaseIcon />
                                <span className="navBtnText">Application</span>
                            </div>
                            <ArrowDownIcon />
                        </>
                    ) : (
                        <>
                            <CaseIcon />
                            <span className="navBtnText">Application</span>
                            <ArrowDownIcon />
                        </>
                    )}
                </button>

                {isApplicationOpen && (
                    <div className="navDropdown" onClick={desktop.close}>
                        {applicationItems.map(({ label, href, key }) => (
                            <button
                                key={key}
                                className={`navDropdownBtn ${isActive(href) ? "navBtnActive" : ""}`}
                                onClick={() => {
                                    handleApplicationAction(key);
                                    desktop.close();
                                }}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {isMobileApplicationOpen && (
                <div className="navDropDownMobile">
                    {applicationItems.map(({ label, href, key }) => (
                        <button
                            key={key}
                            className={`navDropdownBtnMobile ${isActive(href) ? "navBtnActive" : ""}`}
                            onClick={() => {
                                closeMobileMenu();
                                handleApplicationAction(key);
                                mobile.reset();
                            }}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            )}

            <div className="navWrapper navWrapperHeader">
                <button
                    className={`navBtn ${
                        isActive("/leaderboard") ? "navBtnActive navBtnActiveHeader" : ""
                    } ${isMobile ? "navBtnSpace" : ""}`}
                    onClick={() => handleDropdownToggle("leaderboard")}
                >
                    {isMobile ? (
                        <>
                            <div className="navBtnContentMobile">
                                <TrophyIcon className="baseIconSize" />
                                <span className="navBtnText">Leaderboard</span>
                            </div>
                            <ArrowDownIcon />
                        </>
                    ) : (
                        <>
                            <TrophyIcon className="baseIconSize" />
                            <span className="navBtnText">Leaderboard</span>
                            <ArrowDownIcon />
                        </>
                    )}
                </button>

                {isLeaderboardOpen && (
                    <div className="navDropdown navDropdownLeaderboard">
                        {leaderboardItems.map(({ label, tab }) => (
                            <Link
                                key={tab}
                                href={`/leaderboard?tab=${tab}`}
                                className="navDropdownBtn"
                                onClick={desktop.close}
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {isMobileLeaderboardOpen && (
                <div className="navDropDownMobile">
                    {leaderboardItems.map(({ label, tab }) => (
                        <Link
                            key={tab}
                            href={`/leaderboard?tab=${tab}`}
                            className="navDropdownBtnMobile"
                            onClick={() => {
                                closeMobileMenu();
                                mobile.reset();
                            }}
                        >
                            {label}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
}
