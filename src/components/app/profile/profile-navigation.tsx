"use client";

import type { ReactNode } from "react";

import LogoutIcon from "~/logout";
import VerifiedIcon from "~/verified";

export type ProfileNavigationTab = {
    id: string;
    label: string;
    icon: ReactNode;
};

type ProfileNavigationProps = {
    tabs: ProfileNavigationTab[];
    activeTab: string;
    onTabChange: (tabId: string) => void;
    onVerifyClick: () => void;
    onLogoutClick: () => void;
    isMobile: boolean;
};

export default function ProfileNavigation({
    tabs,
    activeTab,
    onTabChange,
    onVerifyClick,
    onLogoutClick,
    isMobile,
}: ProfileNavigationProps) {
    return (
        <>
            <nav className="profileNavList">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`profileNavListItem ${activeTab === tab.id ? "profileNavListItemActive" : ""}`}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                ))}
            </nav>
            {isMobile ? null : (
                <div className="profileDownBtnsContainer">
                    <div className="profileNavInfoBorder profileDownBtnsBorder"></div>

                    <div className="profileDownBtns">
                        <button className="profileDownVerificationBtn" onClick={onVerifyClick}>
                            <VerifiedIcon />
                            <span>Pass verification</span>
                        </button>
                        <button
                            className="profileDownVerificationBtn profileDownLogOutBtn"
                            onClick={onLogoutClick}
                        >
                            <LogoutIcon />
                            <span>Log Out</span>
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
