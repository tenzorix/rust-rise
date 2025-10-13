"use client";

import { useEffect, useRef, useState } from "react";

import { ApplicationPopups } from "./header-application-popups";
import { HeaderLogo } from "./header-logo";
import { HeaderNavigation } from "./header-navigation";
import { HeaderProfile } from "./header-profile";
import { usePathname } from "next/navigation";
import Subtract from "public/assets/svg/subtract";

import gsap from "gsap";

import { usePreloader } from "@/store/use-preloader";

import { useResize } from "@/hooks/useResize";

export default function Header() {
    const pathname = usePathname();

    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [jobApplicationPopupOpen, setJobApplicationPopupOpen] = useState(false);
    const [isLogin, setIsLogin] = useState(false);
    const [staffApplicationPopupOpen, setStaffApplicationPopupOpen] = useState(false);
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupText, setPopupText] = useState("");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const isLoaded = usePreloader((state) => state.isLoaded);
    const headerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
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

    const { isMobile } = useResize();

    useEffect(() => {
        setMobileMenuOpen(!isMobile);
        if (isMobile) {
            setOpenMobileDropdown(null);
        }
    }, [isMobile]);

    const toggleDropdown = (name: string | null) => {
        setOpenDropdown((prev) => (prev === name ? null : name));
    };

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

    const handleToggleMobileMenu = () => {
        setMobileMenuOpen((prev) => {
            const next = !prev;
            if (!next) {
                setOpenMobileDropdown(null);
            }
            return next;
        });
    };

    const handleOpenLogoutConfirm = (text: string) => {
        setPopupText(text);
        setPopupOpen(true);
    };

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
                            <HeaderLogo
                                mobileMenuOpen={mobileMenuOpen}
                                onToggleMobileMenu={handleToggleMobileMenu}
                            />
                            <HeaderNavigation
                                // TODO: много пропсов, нужно оптимизировать
                                isMobile={isMobile}
                                mobileMenuOpen={mobileMenuOpen}
                                isActive={isActive}
                                openDropdown={openDropdown}
                                onToggleDropdown={toggleDropdown}
                                openMobileDropdown={openMobileDropdown}
                                setOpenMobileDropdown={setOpenMobileDropdown}
                                onOpenJobApplication={() => setJobApplicationPopupOpen(true)}
                                onOpenStaffApplication={() => setStaffApplicationPopupOpen(true)}
                                onCloseMobileMenu={() => setMobileMenuOpen(false)}
                            />
                        </div>
                        <HeaderProfile
                            // TODO: много пропсов, нужно оптимизировать
                            isLogin={isLogin}
                            loading={loading}
                            openDropdown={openDropdown}
                            onToggleDropdown={toggleDropdown}
                            onLogin={() => setIsLogin(true)}
                            onCloseDropdown={() => setOpenDropdown(null)}
                            onOpenLogoutConfirm={handleOpenLogoutConfirm}
                        />
                    </div>
                </header>
            </div>
            <ApplicationPopups
                // TODO: много пропсов, нужно оптимизировать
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
