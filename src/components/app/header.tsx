"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Subtract from "public/assets/svg/subtract";

import gsap from "gsap";

import { usePreloader } from "@/store/use-preloader";

import ArrowDownIcon from "~/arrowDown";
import BaseIcon from "~/base";
import CalendarIcon from "~/calendar";
import CaseIcon from "~/case";
import GiShopIcon from "~/giShop";
import PlanetIcon from "~/planet";
import SteamIcon from "~/steam";
import SwapHorizIcon from "~/swapHoriz";
import TrophyIcon from "~/trophy";

export default function Header() {
    const pathname = usePathname();

    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const isLoaded = usePreloader((state) => state.isLoaded);

    const headerRef = useRef<HTMLDivElement | null>(null);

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
                { y: "-100%" },
                { y: "0%", duration: 2.5, ease: "power2.inOut", delay: 0.3 },
            );
        }
    }, [isLoaded]);

    const toggleDropdown = (name: string | null) => {
        setOpenDropdown((prev) => (prev === name ? null : name));
    };

    const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

    return (
        <div className="headerContainer" ref={headerRef}>
            <header className="header">
                <div className="subtractLeft">
                    <Subtract />
                </div>
                <div className="subtractRight">
                    <Subtract />
                </div>
                <div className="headerContent">
                    <div className="headerContentLeft">
                        <Link href="/" className="logo">
                            <Image width={150} height={33} src="/assets/img/logo.png" alt="logo" />
                        </Link>
                        <nav className="nav">
                            <Link
                                href="/trade"
                                className={`navBtn ${isActive("/trade") ? "navBtnActive" : ""}`}
                            >
                                <SwapHorizIcon className="navIcon" />
                                <span className="navBtnText">Trade</span>
                            </Link>
                            <Link
                                href="/base-browser"
                                className={`navBtn ${isActive("/base-browser") ? "navBtnActive" : ""}`}
                            >
                                <BaseIcon />
                                <span className="navBtnText">Base Browser</span>
                            </Link>
                            <Link
                                href="/servers"
                                className={`navBtn ${isActive("/servers") ? "navBtnActive" : ""}`}
                            >
                                <PlanetIcon />
                                <span className="navBtnText">Servers</span>
                            </Link>
                            <Link
                                href="/store"
                                className={`navBtn ${isActive("/store") ? "navBtnActive" : ""}`}
                            >
                                <GiShopIcon />
                                <span className="navBtnText">Store</span>
                            </Link>
                            <Link
                                href="/schedule"
                                className={`navBtn ${isActive("/schedule") ? "navBtnActive" : ""}`}
                            >
                                <CalendarIcon />
                                <span className="navBtnText">Schedule</span>
                            </Link>

                            <div className="navWrapper">
                                <button
                                    className={`navBtn ${
                                        isActive("/application") ? "navBtnActive" : ""
                                    }`}
                                    onClick={() => toggleDropdown("application")}
                                >
                                    <CaseIcon />
                                    <span className="navBtnText">Application</span>
                                    <ArrowDownIcon />
                                </button>

                                {openDropdown === "application" && (
                                    <div
                                        className="navDropdown"
                                        onClick={() => setOpenDropdown(null)}
                                    >
                                        <Link
                                            href="/application/job"
                                            className={`navDropdownBtn ${
                                                isActive("/application/job") ? "navBtnActive" : ""
                                            }`}
                                        >
                                            Job Application
                                        </Link>
                                        <Link
                                            href="/application/staff"
                                            className={`navDropdownBtn ${
                                                isActive("/application/staff") ? "navBtnActive" : ""
                                            }`}
                                        >
                                            Staff Application
                                        </Link>
                                    </div>
                                )}
                            </div>

                            <div className="navWrapper">
                                <button
                                    className={`navBtn ${
                                        isActive("/leaderboard") ? "navBtnActive" : ""
                                    }`}
                                    onClick={() => toggleDropdown("leaderboard")}
                                >
                                    <TrophyIcon />
                                    <span className="navBtnText">Leaderboard</span>
                                    <ArrowDownIcon />
                                </button>

                                {openDropdown === "leaderboard" && (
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
                        </nav>
                    </div>

                    <button className="logIn">
                        <SteamIcon />
                        <span className="logInText">Log In</span>
                    </button>
                </div>
            </header>
        </div>
    );
}
