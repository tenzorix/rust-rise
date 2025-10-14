"use client";

import { useEffect, useMemo, useState } from "react";

import ProfileHeader from "./profile-header";
import ProfileModals from "./profile-modals";
import ProfileNavigation from "./profile-navigation";
import ProfileTabs from "./profile-tabs";
import { useRouter, useSearchParams } from "next/navigation";

import { useResize } from "@/hooks/useResize";

import { profileTabs } from "@/constants/profile";

export default function Profile() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const tab = searchParams.get("tab");
    const DEFAULT_TAB = "trade";
    const [activeTab, setActiveTab] = useState<string>(DEFAULT_TAB);

    const [verifiedPopupOpen, setVerifiedPopupOpen] = useState(false);
    const [confirmPopupOpen, setConfirmPopupOpen] = useState(false);
    const [confirmText, setConfirmText] = useState("");

    const { isMobile } = useResize();

    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const safeIsMobile = mounted ? isMobile : false;
    const validTabs = useMemo(() => new Set(profileTabs.map((t) => t.id)), []);

    useEffect(() => {
        if (!mounted) return;
        if (tab && validTabs.has(tab)) {
            setActiveTab((prev) => (prev === tab ? prev : tab));
        } else if (tab && !validTabs.has(tab)) {
            router.replace(`/profile?tab=${DEFAULT_TAB}`);
            setActiveTab(DEFAULT_TAB);
        }
    }, [mounted, tab, validTabs, router]);

    const openConfirm = (text: string) => {
        setConfirmText(text);
        setConfirmPopupOpen(true);
    };

    return (
        <div className="profile">
            <div className="profileNav">
                <ProfileHeader
                    avatarSrc="/assets/img/base.png"
                    userName="Hanks342"
                    userId="76561198336383471"
                />
                <ProfileNavigation
                    tabs={profileTabs}
                    activeTab={activeTab}
                    onTabChange={(tabId) => {
                        setActiveTab(tabId);
                        router.replace(`/profile?tab=${tabId}`);
                    }}
                    onVerifyClick={() => setVerifiedPopupOpen(true)}
                    onLogoutClick={() =>
                        openConfirm(`Are you sure you want to log out of your account?`)
                    }
                    isMobile={safeIsMobile}
                />
            </div>

            <ProfileTabs activeTab={activeTab} isMobile={safeIsMobile} />

            <ProfileModals
                verifiedPopupOpen={verifiedPopupOpen}
                onCloseVerified={() => setVerifiedPopupOpen(false)}
                confirmPopupOpen={confirmPopupOpen}
                confirmText={confirmText}
                onCloseConfirm={() => setConfirmPopupOpen(false)}
            />
        </div>
    );
}
