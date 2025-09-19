import { Skeleton } from "../skeleton";
import type { HeaderProfileProps } from "./../types";
import Image from "next/image";
import Link from "next/link";

import BaseIcon from "~/base";
import LinkIcon from "~/link";
import LogoIcon from "~/logo";
import LogoutIcon from "~/logout";
import NotificationIcon from "~/notification";
import PlusIcon from "~/plus";
import PurchasesIcon from "~/purchases";
import SessionsIcon from "~/sessions";
import SteamIcon from "~/steam";
import SubmissionIcon from "~/submission";
import SubscriptionsIcon from "~/subscriptions";
import TransactionIcon from "~/transaction";

const TABS = [
    { id: "trade", label: "Trade link", icon: <LinkIcon /> },
    { id: "notification", label: "Notification", icon: <NotificationIcon /> },
    { id: "transaction", label: "Transaction", icon: <TransactionIcon /> },
    { id: "purchases", label: "Purchases", icon: <PurchasesIcon /> },
    { id: "submission", label: "Application Submissions", icon: <SubmissionIcon /> },
    { id: "subscriptions", label: "Subscriptions", icon: <SubscriptionsIcon /> },
    { id: "sessions", label: "Sessions", icon: <SessionsIcon /> },
    { id: "bases", label: "My bases", icon: <BaseIcon /> },
];

export function HeaderProfile({
    isLogin,
    loading,
    openDropdown,
    onToggleDropdown,
    onLogin,
    onCloseDropdown,
    onOpenLogoutConfirm,
}: HeaderProfileProps) {
    if (!isLogin) {
        return (
            <button className="logIn" onClick={onLogin}>
                <SteamIcon className="baseIconSize" />
                <span className="logInText">Log In</span>
            </button>
        );
    }

    const isProfileDropdownOpen = openDropdown === "profile";

    return (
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
                {loading ? <Skeleton className="headerCreditsSkeleton" /> : <span>0.00</span>}

                <Link href="/credits-shop" className="profileInfoAddCredit">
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
                        onClick={() => onToggleDropdown("profile")}
                        aria-expanded={isProfileDropdownOpen}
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

                    {isProfileDropdownOpen && (
                        <div className="navDropdown scheduleDropdown jobApplicationPopupSelect profileDropdown">
                            {TABS.map((tab) => (
                                <Link
                                    href={`/profile?tab=${tab.id}`}
                                    key={tab.id}
                                    onClick={onCloseDropdown}
                                    className="navDropdownBtn profileDropdownBtn"
                                >
                                    {tab.icon}
                                    <span>{tab.label}</span>
                                </Link>
                            ))}
                            <button
                                className="profileDownVerificationBtn profileDownLogOutBtn profileDropdownBtnLogout"
                                onClick={() => {
                                    onOpenLogoutConfirm(
                                        "Are you sure you want to log out of your account?",
                                    );
                                    onCloseDropdown();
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
    );
}
