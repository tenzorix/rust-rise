"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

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
    const { isMobile } = useResize();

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

    useEffect(() => {
        setMobileMenuOpen(!isMobile);
        if (isMobile) {
            setOpenMobileDropdown(null);
        }
    }, [isMobile]);

    const toggleDropdown = useCallback((name: string | null) => {
        setOpenDropdown((prev) => (prev === name ? null : name));
    }, []);
    const handleCloseDropdown = useCallback(() => setOpenDropdown(null), []);

    const toggleMobileDropdown = useCallback((id: string) => {
        setOpenMobileDropdown((prev) => (prev === id ? null : id));
    }, []);
    const resetMobileDropdown = useCallback(() => setOpenMobileDropdown(null), []);

    const isActive = useCallback(
        (href: string) => pathname === href || pathname.startsWith(`${href}/`),
        [pathname],
    );

    const handleToggleMobileMenu = useCallback(() => {
        setMobileMenuOpen((prev) => {
            const next = !prev;
            if (!next) {
                resetMobileDropdown();
            }
            return next;
        });
    }, [resetMobileDropdown]);
    const handleCloseMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

    const handleOpenLogoutConfirm = useCallback((text: string) => {
        setPopupText(text);
        setPopupOpen(true);
    }, []);

    const handleCloseJobApplication = useCallback(() => setJobApplicationPopupOpen(false), []);
    const handleCloseStaffApplication = useCallback(() => setStaffApplicationPopupOpen(false), []);
    const handleCloseConfirm = useCallback(() => setPopupOpen(false), []);
    const handleOpenJobApplication = useCallback(() => setJobApplicationPopupOpen(true), []);
    const handleOpenStaffApplication = useCallback(() => setStaffApplicationPopupOpen(true), []);
    const handleLogin = useCallback(() => setIsLogin(true), []);

    const dropdownControls = useMemo(
        () => ({
            open: openDropdown,
            toggle: toggleDropdown,
            close: handleCloseDropdown,
        }),
        [openDropdown, toggleDropdown, handleCloseDropdown],
    );

    const mobileDropdownControls = useMemo(
        () => ({
            open: openMobileDropdown,
            toggle: toggleMobileDropdown,
            reset: resetMobileDropdown,
        }),
        [openMobileDropdown, toggleMobileDropdown, resetMobileDropdown],
    );

    const navigationConfig = useMemo(
        () => ({
            device: {
                isMobile,
                menuOpen: mobileMenuOpen,
            },
            dropdown: {
                desktop: dropdownControls,
                mobile: mobileDropdownControls,
            },
            actions: {
                isActive,
                openJobApplication: handleOpenJobApplication,
                openStaffApplication: handleOpenStaffApplication,
                closeMobileMenu: handleCloseMobileMenu,
            },
        }),
        [
            isMobile,
            mobileMenuOpen,
            dropdownControls,
            mobileDropdownControls,
            isActive,
            handleOpenJobApplication,
            handleOpenStaffApplication,
            handleCloseMobileMenu,
        ],
    );

    const profileConfig = useMemo(
        () => ({
            isLogin,
            loading,
            onLogin: handleLogin,
            dropdown: dropdownControls,
            onOpenLogoutConfirm: handleOpenLogoutConfirm,
        }),
        [isLogin, loading, handleLogin, dropdownControls, handleOpenLogoutConfirm],
    );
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
                text: popupText,
                onClose: handleCloseConfirm,
            },
        }),
        [
            jobApplicationPopupOpen,
            staffApplicationPopupOpen,
            popupOpen,
            popupText,
            handleCloseJobApplication,
            handleCloseStaffApplication,
            handleCloseConfirm,
        ],
    );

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
                            <HeaderNavigation config={navigationConfig} />
                        </div>
                        <HeaderProfile config={profileConfig} />
                    </div>
                </header>
            </div>
            <ApplicationPopups popups={applicationPopups} />
        </>
    );
}
