import type { HeaderNavigationProps } from "./../types";
import Link from "next/link";

import ArrowDownIcon from "~/arrowDown";
import BaseIcon from "~/base";
import CalendarIcon from "~/calendar";
import CaseIcon from "~/case";
import GiShopIcon from "~/giShop";
import PlanetIcon from "~/planet";
import SwapHorizIcon from "~/swapHoriz";
import TrophyIcon from "~/trophy";

const PRIMARY_LINKS = [
    { href: "/trade", label: "Trade", icon: <SwapHorizIcon className="baseIconSize" /> },
    { href: "/base-browser", label: "Base Browser", icon: <BaseIcon /> },
    { href: "/servers", label: "Servers", icon: <PlanetIcon /> },
    { href: "/store", label: "Store", icon: <GiShopIcon /> },
    { href: "/schedule", label: "Schedule", icon: <CalendarIcon /> },
];

const APPLICATION_ITEMS = [
    { label: "Job Application", href: "/application/job", key: "job" },
    { label: "Staff Application", href: "/application/staff", key: "staff" },
];

const LEADERBOARD_ITEMS = [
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

export function HeaderNavigation({
    isMobile,
    mobileMenuOpen,
    isActive,
    openDropdown,
    onToggleDropdown,
    openMobileDropdown,
    setOpenMobileDropdown,
    onOpenJobApplication,
    onOpenStaffApplication,
    onCloseMobileMenu,
}: HeaderNavigationProps) {
    if (!mobileMenuOpen) return null;

    const handleNavClick = () => {
        if (isMobile) {
            onCloseMobileMenu();
            setOpenMobileDropdown(null);
        }
    };

    const handleDropdownToggle = (id: string) => {
        if (!isMobile) {
            onToggleDropdown(id);
        } else {
            setOpenMobileDropdown((prev) => (prev === id ? null : id));
        }
    };

    const isApplicationOpen = !isMobile && openDropdown === "application";
    const isLeaderboardOpen = !isMobile && openDropdown === "leaderboard";

    const isMobileApplicationOpen = isMobile && openMobileDropdown === "application";
    const isMobileLeaderboardOpen = isMobile && openMobileDropdown === "leaderboard";

    const handleApplicationAction = (key: string) => {
        if (key === "job") {
            onOpenJobApplication();
        } else {
            onOpenStaffApplication();
        }
    };

    return (
        <nav className="nav">
            {PRIMARY_LINKS.map(({ href, label, icon }) => (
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
                    <div className="navDropdown" onClick={() => onToggleDropdown(null)}>
                        {APPLICATION_ITEMS.map(({ label, href, key }) => (
                            <button
                                key={key}
                                className={`navDropdownBtn ${isActive(href) ? "navBtnActive" : ""}`}
                                onClick={() => {
                                    handleApplicationAction(key);
                                    onToggleDropdown(null);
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
                    {APPLICATION_ITEMS.map(({ label, href, key }) => (
                        <button
                            key={key}
                            className={`navDropdownBtnMobile ${
                                isActive(href) ? "navBtnActive" : ""
                            }`}
                            onClick={() => {
                                onCloseMobileMenu();
                                handleApplicationAction(key);
                                setOpenMobileDropdown(null);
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
                        {LEADERBOARD_ITEMS.map(({ label, tab }) => (
                            <Link
                                key={tab}
                                href={`/leaderboard?tab=${tab}`}
                                className="navDropdownBtn"
                                onClick={() => onToggleDropdown(null)}
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {isMobileLeaderboardOpen && (
                <div className="navDropDownMobile">
                    {LEADERBOARD_ITEMS.map(({ label, tab }) => (
                        <Link
                            key={tab}
                            href={`/leaderboard?tab=${tab}`}
                            className="navDropdownBtnMobile"
                            onClick={() => {
                                onCloseMobileMenu();
                                setOpenMobileDropdown(null);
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

// TODO: много строк кода, нужно оптимизировать
