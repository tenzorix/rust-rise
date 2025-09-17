"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Skeleton } from "./skeleton";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Subtract from "public/assets/svg/subtract";

import gsap from "gsap";

import { usePreloader } from "@/store/use-preloader";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import ArrowDownIcon from "~/arrowDown";
import BaseIcon from "~/base";
import CalendarIcon from "~/calendar";
import CaseIcon from "~/case";
import CloseIcon from "~/close";
import GiShopIcon from "~/giShop";
import LinkIcon from "~/link";
import LogoIcon from "~/logo";
import LogoutIcon from "~/logout";
import MenuIcon from "~/menu";
import NotificationIcon from "~/notification";
import PlanetIcon from "~/planet";
import PlusIcon from "~/plus";
import PurchasesIcon from "~/purchases";
import SessionsIcon from "~/sessions";
import SteamIcon from "~/steam";
import SubmissionIcon from "~/submission";
import SubscriptionsIcon from "~/subscriptions";
import SwapHorizIcon from "~/swapHoriz";
import TerminateIcon from "~/terminate";
import TransactionIcon from "~/transaction";
import TrophyIcon from "~/trophy";

export default function Header() {
    const pathname = usePathname();

    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [jobApplicationPopupOpen, setJobApplicationPopupOpen] = useState(false);
    const [isLogin, setIsLogin] = useState(false);
    const [staffApplicationPopupOpen, setStaffApplicationPopupOpen] = useState(false);
    const [popupOpen, setPopupOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [popupText, setPopupText] = useState("");
    const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
    const isLoaded = usePreloader((state) => state.isLoaded);
    const [loading, setLoading] = useState(true);

    const openPopup = (text: string) => {
        setPopupText(text);
        setPopupOpen(true);
    };

    const headerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
                setOpenDropdown(null);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    useEffect(() => {
        if (isLoaded && headerRef.current) {
            gsap.fromTo(
                headerRef.current,
                // { y: "-100%" },
                { y: "0%" },
                { y: "0%", duration: 2.5, ease: "power2.inOut", delay: 0.3 },
            );
        }
    }, [isLoaded]);
    useEffect(() => {
        function handleResize() {
            setIsMobile(window.innerWidth <= 850);
            if (window.innerWidth > 850) {
                setMobileMenuOpen(true);
            } else {
                setMobileMenuOpen(false);
            }
        }

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const toggleDropdown = (name: string | null) => {
        setOpenDropdown((prev) => (prev === name ? null : name));
    };

    const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

    return (
        <>
            <div className="headerContainer" ref={headerRef}>
                <header className={`header ${mobileMenuOpen ? "headerBr" : ""}`}>
                    <div className="subtractLeft">
                        <Subtract />
                    </div>
                    <div className="subtractRight">
                        <Subtract />
                    </div>
                    <div className="headerContent">
                        <div className="headerContentLeft">
                            <Link href="/" className="logo">
                                <Image
                                    width={200}
                                    height={200}
                                    src="/assets/img/logo.png"
                                    alt="logo"
                                    className="logoRustRiseSize"
                                />
                            </Link>

                            <div className="headerContentLeftMobile">
                                <button
                                    className="headerContentMobileMenu"
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                >
                                    <MenuIcon />
                                </button>
                                <Link href="/">
                                    <LogoIcon className="logoMobileIcon" />
                                </Link>
                            </div>

                            {mobileMenuOpen ? (
                                <nav className="nav">
                                    <Link
                                        href="/trade"
                                        className={`navBtn ${isActive("/trade") ? "navBtnActive navBtnActiveHeader" : ""}`}
                                        onClick={() => {
                                            if (isMobile) setMobileMenuOpen(false);
                                        }}
                                    >
                                        <SwapHorizIcon className="baseIconSize" />
                                        <span className="navBtnText">Trade</span>
                                    </Link>
                                    <Link
                                        href="/base-browser"
                                        className={`navBtn ${isActive("/base-browser") ? "navBtnActive navBtnActiveHeader" : ""}`}
                                        onClick={() => {
                                            if (isMobile) setMobileMenuOpen(false);
                                        }}
                                    >
                                        <BaseIcon />
                                        <span className="navBtnText">Base Browser</span>
                                    </Link>
                                    <Link
                                        href="/servers"
                                        className={`navBtn ${isActive("/servers") ? "navBtnActive navBtnActiveHeader" : ""}`}
                                        onClick={() => {
                                            if (isMobile) setMobileMenuOpen(false);
                                        }}
                                    >
                                        <PlanetIcon />
                                        <span className="navBtnText">Servers</span>
                                    </Link>
                                    <Link
                                        href="/store"
                                        className={`navBtn ${isActive("/store") ? "navBtnActive navBtnActiveHeader" : ""}`}
                                        onClick={() => {
                                            if (isMobile) setMobileMenuOpen(false);
                                        }}
                                    >
                                        <GiShopIcon />
                                        <span className="navBtnText">Store</span>
                                    </Link>
                                    <Link
                                        href="/schedule"
                                        className={`navBtn ${isActive("/schedule") ? "navBtnActive navBtnActiveHeader" : ""}`}
                                        onClick={() => {
                                            if (isMobile) setMobileMenuOpen(false);
                                        }}
                                    >
                                        <CalendarIcon />
                                        <span className="navBtnText">Schedule</span>
                                    </Link>

                                    <div className="navWrapper navWrapperHeader">
                                        <button
                                            className={`navBtn ${
                                                isActive("/application") ? "navBtnActive" : ""
                                            } ${isMobile ? "navBtnSpace" : ""}`}
                                            onClick={() => {
                                                if (!isMobile) {
                                                    toggleDropdown("application");
                                                } else {
                                                    setOpenMobileDropdown(
                                                        openMobileDropdown === "application"
                                                            ? null
                                                            : "application",
                                                    );
                                                }
                                            }}
                                        >
                                            {isMobile ? (
                                                <>
                                                    <div className="navBtnContentMobile">
                                                        <CaseIcon />
                                                        <span className="navBtnText">
                                                            Application
                                                        </span>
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

                                        {!isMobile && openDropdown === "application" && (
                                            <div
                                                className="navDropdown"
                                                onClick={() => setOpenDropdown(null)}
                                            >
                                                <button
                                                    className={`navDropdownBtn ${
                                                        isActive("/application/job")
                                                            ? "navBtnActive"
                                                            : ""
                                                    }`}
                                                    onClick={() => setJobApplicationPopupOpen(true)}
                                                >
                                                    Job Application
                                                </button>
                                                <button
                                                    className={`navDropdownBtn ${
                                                        isActive("/application/staff")
                                                            ? "navBtnActive"
                                                            : ""
                                                    }`}
                                                    onClick={() =>
                                                        setStaffApplicationPopupOpen(true)
                                                    }
                                                >
                                                    Staff Application
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {isMobile && openMobileDropdown === "application" && (
                                        <div className="navDropDownMobile">
                                            <button
                                                className={`navDropdownBtnMobile ${
                                                    isActive("/application/job")
                                                        ? "navBtnActive"
                                                        : ""
                                                }`}
                                                onClick={() => {
                                                    setMobileMenuOpen(false);
                                                    setJobApplicationPopupOpen(true);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                Job Application
                                            </button>
                                            <button
                                                className={`navDropdownBtnMobile ${
                                                    isActive("/application/staff")
                                                        ? "navBtnActive"
                                                        : ""
                                                }`}
                                                onClick={() => {
                                                    setMobileMenuOpen(false);
                                                    setStaffApplicationPopupOpen(true);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                Staff Application
                                            </button>
                                        </div>
                                    )}

                                    <div className="navWrapper navWrapperHeader">
                                        <button
                                            className={`navBtn ${
                                                isActive("/leaderboard")
                                                    ? "navBtnActive navBtnActiveHeader"
                                                    : ""
                                            } ${isMobile ? "navBtnSpace" : ""}`}
                                            onClick={() => {
                                                if (!isMobile) {
                                                    toggleDropdown("leaderboard");
                                                } else {
                                                    setOpenMobileDropdown(
                                                        openMobileDropdown === "leaderboard"
                                                            ? null
                                                            : "leaderboard",
                                                    );
                                                }
                                            }}
                                        >
                                            {isMobile ? (
                                                <>
                                                    <div className="navBtnContentMobile">
                                                        <TrophyIcon className="baseIconSize" />
                                                        <span className="navBtnText">
                                                            Leaderboard
                                                        </span>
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

                                        {!isMobile && openDropdown === "leaderboard" && (
                                            <div
                                                className="navDropdown"
                                                onClick={() => setOpenDropdown(null)}
                                            >
                                                <Link
                                                    href="/leaderboard?tab=10X+Players"
                                                    className="navDropdownBtn"
                                                >
                                                    10X Player
                                                </Link>
                                                <Link
                                                    href="/leaderboard?tab=Bedwars"
                                                    className="navDropdownBtn"
                                                >
                                                    Bedwars
                                                </Link>
                                                <Link
                                                    href="/leaderboard?tab=EU+RustFortress+-+Players"
                                                    className="navDropdownBtn"
                                                >
                                                    EU Rust Fortress - Players
                                                </Link>
                                                <Link
                                                    href="/leaderboard?tab=FFA+AK+47"
                                                    className="navDropdownBtn"
                                                >
                                                    FFA AK47
                                                </Link>
                                                <Link
                                                    href="/leaderboard?tab=FFA+Large"
                                                    className="navDropdownBtn"
                                                >
                                                    FFA Large
                                                </Link>
                                                <Link
                                                    href="/leaderboard?tab=FFA+Primitive"
                                                    className="navDropdownBtn"
                                                >
                                                    FFA Primitive
                                                </Link>
                                                <Link
                                                    href="/leaderboard?tab=FFA+T2"
                                                    className="navDropdownBtn"
                                                >
                                                    FFA T2
                                                </Link>
                                                <Link
                                                    href="/leaderboard?tab=FFA+Walls"
                                                    className="navDropdownBtn"
                                                >
                                                    FFA Walls
                                                </Link>
                                                <Link
                                                    href="/leaderboard?tab=GunGame"
                                                    className="navDropdownBtn"
                                                >
                                                    GunGame
                                                </Link>
                                                <Link
                                                    href="/leaderboard?tab=Scrims"
                                                    className="navDropdownBtn"
                                                >
                                                    Scrims
                                                </Link>
                                            </div>
                                        )}
                                    </div>

                                    {isMobile && openMobileDropdown === "leaderboard" && (
                                        <div className="navDropDownMobile">
                                            <Link
                                                href="/leaderboard?tab=10X+Players"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                10X Player
                                            </Link>
                                            <Link
                                                href="/leaderboard?tab=Bedwars"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                Bedwars
                                            </Link>
                                            <Link
                                                href="/leaderboard?tab=EU+RustFortress+-+Players"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                EU Rust Fortress - Players
                                            </Link>
                                            <Link
                                                href="/leaderboard?tab=FFA+AK+47"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                FFA AK47
                                            </Link>
                                            <Link
                                                href="/leaderboard?tab=FFA+Large"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                FFA Large
                                            </Link>
                                            <Link
                                                href="/leaderboard?tab=FFA+Primitive"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                FFA Primitive
                                            </Link>
                                            <Link
                                                href="/leaderboard?tab=FFA+T2"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                FFA T2
                                            </Link>
                                            <Link
                                                href="/leaderboard?tab=FFA+Walls"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                FFA Walls
                                            </Link>
                                            <Link
                                                href="/leaderboard?tab=GunGame"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                GunGame
                                            </Link>
                                            <Link
                                                href="/leaderboard?tab=Scrims"
                                                className="navDropdownBtnMobile"
                                                onClick={() => {
                                                    if (isMobile) setMobileMenuOpen(false);
                                                    setOpenMobileDropdown(null);
                                                }}
                                            >
                                                Scrims
                                            </Link>
                                        </div>
                                    )}
                                </nav>
                            ) : (
                                ""
                            )}
                        </div>

                        {isLogin ? (
                            <div className="profileInfoContainer">
                                <div className="profileInfo">
                                    <div className="profileInfoCreditImgContainer">
                                        <Image
                                            src={"/assets/img/gems/gem-1.png"}
                                            width={100}
                                            height={100}
                                            alt="credits"
                                            className="profileInfoCreditImg"
                                        />
                                        <Image
                                            src={"/assets/img/gems/gem-1.png"}
                                            width={100}
                                            height={100}
                                            alt="credits"
                                            className="profileInfoCreditImgBack"
                                        />
                                    </div>
                                    {loading ? (
                                        <Skeleton className="headerCreditsSkeleton" />
                                    ) : (
                                        <span>0.00</span>
                                    )}

                                    <Link href={"/credits-shop"} className="profileInfoAddCredit">
                                        <PlusIcon />
                                    </Link>
                                </div>
                                <div className="profileInfo profileInfo2">
                                    {loading ? (
                                        <Skeleton className="leaderboardResultsPrimeCard profilePrime" />
                                    ) : (
                                        <div className="leaderboardResultsPrimeCard profilePrime">
                                            <LogoIcon className="primeLogoHeader" />
                                            <span>PRIME</span>
                                        </div>
                                    )}
                                    <div className="navWrapper transactionNavWrapper jobApplicationPopupSelect profileDropdownContainer">
                                        <button
                                            className="profileInfoImgContainer"
                                            onClick={() => toggleDropdown("profile")}
                                        >
                                            {loading ? (
                                                <Skeleton className="profileInfoImg" />
                                            ) : (
                                                <Image
                                                    src={"/assets/img/base.png"}
                                                    width={100}
                                                    height={100}
                                                    alt="profile"
                                                    className="profileInfoImg"
                                                />
                                            )}
                                        </button>

                                        {openDropdown === "profile" && (
                                            <div className="navDropdown scheduleDropdown jobApplicationPopupSelect profileDropdown">
                                                {tabs.map((tab) => (
                                                    <Link
                                                        href={`/profile?tab=${tab.id}`}
                                                        key={tab.id}
                                                        onClick={() => setOpenDropdown(null)}
                                                        className="navDropdownBtn profileDropdownBtn"
                                                    >
                                                        {tab.icon}
                                                        <span>{tab.label}</span>
                                                    </Link>
                                                ))}
                                                <button
                                                    className="profileDownVerificationBtn profileDownLogOutBtn profileDropdownBtnLogout"
                                                    onClick={() => {
                                                        openPopup(
                                                            `Are you sure you want to log out of your account?`,
                                                        );
                                                        setOpenDropdown(null);
                                                    }}
                                                >
                                                    <LogoutIcon />
                                                    <span>Log Out</span>
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <button className="logIn" onClick={() => setIsLogin(true)}>
                                <SteamIcon className="baseIconSize" />
                                <span className="logInText">Log In</span>
                            </button>
                        )}
                    </div>
                </header>
            </div>
            <JobApplicationPopup
                popupOpen={jobApplicationPopupOpen}
                onClose={() => setJobApplicationPopupOpen(false)}
            />
            <StaffApplicationPopup
                popupOpen={staffApplicationPopupOpen}
                onClose={() => setStaffApplicationPopupOpen(false)}
            />
            <Confirm text={popupText} popupOpen={popupOpen} onClose={() => setPopupOpen(false)} />
        </>
    );
}

function JobApplicationPopup({ popupOpen, onClose }: { popupOpen: boolean; onClose: () => void }) {
    const fields = [
        { label: "Steam Account", placeholder: "(Link)" },
        { label: "Discord Name/ID", placeholder: "Discord Name/ID" },
        { label: "Job position", placeholder: "" },
        { label: "Experience/Portfolio", placeholder: "Write here" },
        { label: "Availability (schedules)", placeholder: "Write here" },
    ];
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    const handleSubmit = async () => {
        try {
            const isOk = Math.random() > 0.75;
            if (!isOk) throw new Error("Server error");

            handleSuccessToast("Job application submitted successfully!");
            inputRefs.current.forEach((input) => {
                if (input) input.value = "";
            });
            setFocusedIndex(null);
            setIsOpen(false);
            onClose();
        } catch (err) {
            handleErrorToast("Failed to submit application. Please try again later.");
            console.error(err);
        }
    };

    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="jobApplicationPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <div className="applicationPopupInfo">
                    <span className="applicationPopupInfoHeader">Job Application</span>
                    <span className="jobApplicationPopupInfoText">
                        Including many custom gamemodes such as a variety of FFA&apos;s, Targets,
                        Aimbots, Arenas and Scrims, this server have everything to improve your PvP
                        gameplay. You will also be able to compete for prizes through our
                        leaderboards each season
                    </span>
                </div>
                {fields.map((field, index) => (
                    <div key={index} className="applicationPopupContent">
                        <span className="applicationPopupContentHeader">{field.label}</span>

                        {index === 2 ? (
                            <div className="navWrapper transactionNavWrapper jobApplicationPopupSelect">
                                <button
                                    className={`scheduleGamemodes jobApplicationPopupSelect ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                                    onClick={toggleDropdown}
                                >
                                    <span className="jobApplicationPopupSelectText">
                                        Select option
                                    </span>
                                    <div
                                        style={{
                                            transition: "0.3s",
                                            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                            transformOrigin: "50% 50%",
                                        }}
                                        className="baseIconSize"
                                    >
                                        <ArrowDownIcon />
                                    </div>
                                </button>

                                {isOpen && (
                                    <div className="navDropdown scheduleDropdown jobApplicationPopupSelect">
                                        <button className="navDropdownBtn" onClick={toggleDropdown}>
                                            job 1
                                        </button>
                                        <button className="navDropdownBtn" onClick={toggleDropdown}>
                                            job 2
                                        </button>
                                        <button className="navDropdownBtn" onClick={toggleDropdown}>
                                            job 3
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div
                                className={`resultsSearch reviewInput ${
                                    focusedIndex === index ? "focused focusedTrade" : ""
                                }`}
                                onClick={() => inputRefs.current[index]?.focus()}
                            >
                                <input
                                    ref={(el) => (inputRefs.current[index] = el)}
                                    className="resultsSearchInput"
                                    placeholder={field.placeholder}
                                    onFocus={() => setFocusedIndex(index)}
                                    onBlur={() => setFocusedIndex(null)}
                                />
                                <button
                                    className={`resultSearchClear ${
                                        focusedIndex === index ? "active" : ""
                                    }`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const input = inputRefs.current[index];
                                        if (input) {
                                            input.value = "";
                                            input.blur();
                                            setFocusedIndex(null);
                                        }
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="8"
                                        height="8"
                                        viewBox="0 0 8 8"
                                        fill="none"
                                    >
                                        <path
                                            d="M0.4697 0.4698C0.7443 0.1952 1.1791 0.1778 1.4736 0.4181L1.5303 0.4698L7.5303 6.4698L7.582 6.5265C7.8223 6.8211 7.8049 7.2558 7.5303 7.5304C7.2557 7.805 6.8209 7.8225 6.5264 7.5822L6.4697 7.5304L0.4697 1.5304L0.418 1.4738C0.1777 1.1792 0.1951 0.7444 0.4697 0.4698Z
                    M6.4697 0.4697C6.7626 0.1768 7.2374 0.1768 7.5303 0.4697C7.8232 0.7626 7.8232 1.2373 7.5303 1.5302L1.5303 7.5302C1.2374 7.8231 0.7626 7.8231 0.4697 7.5302C0.1768 7.2373 0.1768 6.7626 0.4697 6.4697L6.4697 0.4697Z"
                                            className={`resultSearchClear ${
                                                focusedIndex === index ? "active" : ""
                                            }`}
                                        />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>
                ))}
                <button className="applicationPopupBtn" onClick={handleSubmit}>
                    <span>Join</span>
                </button>
            </div>
        </div>
    );
}

function StaffApplicationPopup({
    popupOpen,
    onClose,
}: {
    popupOpen: boolean;
    onClose: () => void;
}) {
    const fields = [
        { label: "What's your Steam Account?", placeholder: "(Link)" },
        { label: "Do you have any alt accounts? If so link them bellow", placeholder: "(Link)" },
        { label: "What's your Discord Name/ID", placeholder: "Discord Name/ID" },
        { label: "What's your Age?", placeholder: "" },
        { label: "What's your Email?", placeholder: "Write here" },
        { label: "Where are you from? (Country and Time Zone)", placeholder: "Write here" },
        { label: "What can you bring to the team at RUSTRISE.GG?", placeholder: "Write here" },
        { label: "What server would you like to be staff on?", placeholder: "" },
        {
            label: "Do you currently have a position at another rust server/ organization? If yes, please state them below with your role title.",
            placeholder: "Write here",
        },
        {
            label: "Do you have previous experience with moderating or administrating? If yes, explain...",
            placeholder: "Write here",
        },
        { label: "Why do you want to join the team at RUSTRISE.GG?", placeholder: "Write here" },
    ];

    const textareaIndexes = new Set([6, 8, 9, 10]);

    const fieldRefs = useRef<Array<HTMLInputElement | HTMLTextAreaElement | null>>([]);
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

    const onClearField = useCallback((e: React.MouseEvent, idx: number) => {
        e.stopPropagation();
        const ref = fieldRefs.current[idx];
        if (ref) {
            ref.value = "";
            ref.blur();
        }
        setFocusedIndex(null);
    }, []);

    const handleSubmit = async () => {
        try {
            const isOk = Math.random() > 0.75;
            if (!isOk) throw new Error("Server error");

            handleSuccessToast("Staff application submitted successfully!");

            fieldRefs.current.forEach((ref) => {
                if (ref) ref.value = "";
            });
            setFocusedIndex(null);
            onClose();
        } catch (err) {
            handleErrorToast("Failed to submit application. Please try again later.");
            console.error(err);
        }
    };

    const handleTextareaInput = useCallback((e: React.FormEvent<HTMLTextAreaElement>) => {
        const t = e.currentTarget;
        t.style.height = "auto";
        t.style.height = `${t.scrollHeight}px`;
    }, []);

    const ClearIcon = ({ active }: { active?: boolean }) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
            <path
                d="M0.4697 0.4698C0.7443 0.1952 1.1791 0.1778 1.4736 0.4181L1.5303 0.4698L7.5303 6.4698L7.582 6.5265C7.8223 6.8211 7.8049 7.2558 7.5303 7.5304C7.2557 7.805 6.8209 7.8225 6.5264 7.5822L6.4697 7.5304L0.4697 1.5304L0.418 1.4738C0.1777 1.1792 0.1951 0.7444 0.4697 0.4698Z M6.4697 0.4697C6.7626 0.1768 7.2374 0.1768 7.5303 0.4697C7.8232 0.7626 7.8232 1.2373 7.5303 1.5302L1.5303 7.5302C1.2374 7.8231 0.7626 7.8231 0.4697 7.5302C0.1768 7.2373 0.1768 6.7626 0.4697 6.4697L6.4697 0.4697Z"
                className={`resultSearchClear ${active ? "active" : ""}`}
            />
        </svg>
    );

    const SelectField = ({
        idx,
        placeholder,
        options,
    }: {
        idx: number;
        placeholder?: string;
        options: string[];
    }) => {
        const [open, setOpen] = useState(false);
        const [value, setValue] = useState("");

        const toggleDropdown = (e?: React.MouseEvent) => {
            e?.stopPropagation();
            setOpen((s) => !s);
        };

        return (
            <div className="navWrapper transactionNavWrapper jobApplicationPopupSelect">
                <button
                    className={`scheduleGamemodes jobApplicationPopupSelect ${
                        open ? "navBtnActive scheduleBtnWrapper" : ""
                    }`}
                    onClick={toggleDropdown}
                >
                    <span className="jobApplicationPopupSelectText">{value || placeholder}</span>
                    <div
                        style={{
                            transition: "0.3s",
                            transform: open ? "rotate(180deg)" : "rotate(0deg)",
                            transformOrigin: "50% 50%",
                        }}
                        className="baseIconSize"
                    >
                        <ArrowDownIcon />
                    </div>
                </button>

                {open && (
                    <div className="navDropdown scheduleDropdown jobApplicationPopupSelect staffApplicationPopupSelect">
                        {options.map((opt, i) => (
                            <button
                                key={i}
                                className="navDropdownBtn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setValue(opt);
                                    const ref = fieldRefs.current[idx];
                                    if (ref) (ref as HTMLInputElement).value = opt;
                                    setOpen(false);
                                }}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                )}
                <input ref={(el) => (fieldRefs.current[idx] = el)} style={{ display: "none" }} />
            </div>
        );
    };
    const days = Array.from({ length: 31 }, (_, i) => String(i + 1));
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    const years = Array.from({ length: 80 }, (_, i) => String(2025 - i));
    const servers = ["Training grounds", "Server 2", "Server 3", "Server 4", "Server 5"];

    const renderField = (field: (typeof fields)[number], index: number) => {
        const isTextarea = textareaIndexes.has(index);

        if (index === 3) {
            return (
                <div className="applicationPopupContent" key={index}>
                    <span className="applicationPopupContentHeader">{field.label}</span>
                    <div className="staffApplicationPopupContent">
                        <SelectField placeholder={"1"} options={days} idx={index} />
                        <input
                            ref={(el) => (fieldRefs.current[index] = el)}
                            style={{ display: "none" }}
                        />
                        <SelectField placeholder={"January"} options={months} idx={index} />
                        <input
                            ref={(el) => (fieldRefs.current[index] = el)}
                            style={{ display: "none" }}
                        />
                        <SelectField placeholder={"1980"} options={years} idx={index} />
                        <input
                            ref={(el) => (fieldRefs.current[index] = el)}
                            style={{ display: "none" }}
                        />
                    </div>
                </div>
            );
        }
        if (index === 7) {
            return (
                <div className="applicationPopupContent" key={index}>
                    <span className="applicationPopupContentHeader">{field.label}</span>
                    <SelectField placeholder={"Select option"} options={servers} idx={index} />
                    <input
                        ref={(el) => (fieldRefs.current[index] = el)}
                        style={{ display: "none" }}
                    />
                </div>
            );
        }

        return (
            <div className="applicationPopupContent" key={index}>
                <span className="applicationPopupContentHeader">{field.label}</span>

                {isTextarea ? (
                    <div
                        className={`resultsSearch publishInput2 ${focusedIndex === index ? "focused" : ""}`}
                        onClick={() => fieldRefs.current[index]?.focus()}
                    >
                        <textarea
                            ref={(el) => (fieldRefs.current[index] = el)}
                            className="resultsSearchInput"
                            placeholder={field.placeholder}
                            onFocus={() => setFocusedIndex(index)}
                            onBlur={() => setFocusedIndex(null)}
                            rows={1}
                            style={{ resize: "none", overflow: "hidden" }}
                            onInput={handleTextareaInput}
                        />
                        <button
                            className={`resultSearchClear ${focusedIndex === index ? "active" : ""}`}
                            onClick={(e) => onClearField(e, index)}
                        >
                            <ClearIcon active={focusedIndex === index} />
                        </button>
                    </div>
                ) : (
                    <div
                        className={`resultsSearch reviewInput ${focusedIndex === index ? "focused focusedTrade" : ""}`}
                        onClick={() => fieldRefs.current[index]?.focus()}
                    >
                        <input
                            ref={(el) => (fieldRefs.current[index] = el)}
                            className="resultsSearchInput"
                            placeholder={field.placeholder}
                            onFocus={() => setFocusedIndex(index)}
                            onBlur={() => setFocusedIndex(null)}
                        />
                        <button
                            className={`resultSearchClear ${focusedIndex === index ? "active" : ""}`}
                            onClick={(e) => onClearField(e, index)}
                        >
                            <ClearIcon active={focusedIndex === index} />
                        </button>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="staffApplicationPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>

                <div className="applicationPopupInfo">
                    <span className="applicationPopupInfoHeader">Staff Application</span>
                    <span className="jobApplicationPopupInfoText">
                        Including many custom gamemodes such as a variety of FFA&apos;s, Targets,
                        Aimbots, Arenas and Scrims, this server have everything to improve your PvP
                        gameplay. You will also be able to compete for prizes through our
                        leaderboards each season
                    </span>
                </div>

                {fields.map((f, i) => renderField(f, i))}

                <button className="applicationPopupBtn" onClick={handleSubmit}>
                    <span>Join</span>
                </button>
            </div>
        </div>
    );
}

function Confirm({
    text,
    popupOpen,
    onClose,
}: {
    text: string;
    popupOpen: boolean;
    onClose: () => void;
}) {
    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="confirmPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <p>{text}</p>
                <div className="confirmPopupBtns">
                    <button className="confirmPopupBtn">
                        <TerminateIcon className="confirmPopupBtnIcon" />
                        <span className="confirmPopupBtnText">Cancel</span>
                    </button>
                    <button className="confirmPopupBtn">Terminate</button>
                </div>
            </div>
        </div>
    );
}

const tabs = [
    { id: "trade", label: "Trade link", icon: <LinkIcon /> },
    { id: "notification", label: "Notification", icon: <NotificationIcon /> },
    { id: "transaction", label: "Transaction", icon: <TransactionIcon /> },
    { id: "purchases", label: "Purchases", icon: <PurchasesIcon /> },
    { id: "submission", label: "Application Submissions", icon: <SubmissionIcon /> },
    { id: "subscriptions", label: "Subscriptions", icon: <SubscriptionsIcon /> },
    { id: "sessions", label: "Sessions", icon: <SessionsIcon /> },
    { id: "bases", label: "My bases", icon: <BaseIcon /> },
];
