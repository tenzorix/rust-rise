"use client";

import { useEffect, useState } from "react";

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

    const [activeTab, setActiveTab] = useState<string>((tab as string) || "trade");
    const [verifiedPopupOpen, setVerifiedPopupOpen] = useState(false);
    const [confirmPopupOpen, setConfirmPopupOpen] = useState(false);
    const [confirmText, setConfirmText] = useState("");
    const { isMobile } = useResize();

    const openConfirm = (text: string) => {
        setConfirmText(text);
        setConfirmPopupOpen(true);
    };

    useEffect(() => {
        if (tab && tab !== activeTab) {
            setActiveTab(tab as string);
        }
    }, [tab]);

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
                        router.push(`/profile?tab=${tabId}`);
                    }}
                    onVerifyClick={() => setVerifiedPopupOpen(true)}
                    onLogoutClick={() =>
                        openConfirm(`Are you sure you want to log out of your account?`)
                    }
                    isMobile={isMobile}
                />
            </div>
            <ProfileTabs activeTab={activeTab} isMobile={isMobile} />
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
