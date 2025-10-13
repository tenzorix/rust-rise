"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../../skeleton";
import { Confirm } from "../profile-modals";

import { sessionsData } from "@/constants/profile";

import TerminateIcon from "~/terminate";

type SessionsTabProps = {
    isMobile: boolean;
};

export function SessionsTab({ isMobile }: SessionsTabProps) {
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupText, setPopupText] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const openPopup = (text: string) => {
        setPopupText(text);
        setPopupOpen(true);
    };

    return (
        <div className="sessionContainer">
            <div className="transactionInfo">
                <h2 className="profileHeader profileHeaderTransaction">SESSIONS</h2>
            </div>
            <div className="leaderboardResults">
                <div className="leaderboardResultsStatsContainer sessionMobile">
                    <div className="leaderboardResultsNum">#</div>
                    <div className="leaderboardResultsStatsNames sessionsResultsStatsNames">
                        <div className="leaderboardResultsStat">DEVICE</div>
                        <div className="leaderboardResultsStat">BROWSER:</div>
                        <div className="leaderboardResultsStat">LOCATION:</div>
                        <div className="leaderboardResultsStat">LAST ACTIVE:</div>
                    </div>
                </div>
                <div className="currentSession">Current session</div>
                {sessionsData.map((session) =>
                    isMobile ? (
                        loading ? (
                            Array.from({ length: 12 }).map((_, i) => (
                                <Skeleton key={i} className="transactionMobileSkeleton" />
                            ))
                        ) : (
                            <div
                                key={session.id}
                                className={`leaderboardResultsStats sessionItem ${session.current === true ? "sessionItemCurrent" : ""}`}
                            >
                                <div className="transactionItemContainer">
                                    <div className="sessionItemImg">{session.device.img}</div>
                                    <div className="sessionItemContentDevice">
                                        <span className="sessionItemDevice">
                                            {session.device.os}
                                        </span>
                                        <span className="sessionItemIp">{session.device.ip}</span>
                                    </div>
                                </div>
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">Browser</span>
                                    <span className="purchaseMobileItemInfoText">
                                        {session.browser}
                                    </span>
                                </div>
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">Location:</span>
                                    <span className="purchaseMobileItemInfoText">
                                        {session.location}
                                    </span>
                                </div>
                                <div className="purchaseMobileItemInfo">
                                    <span className="purchaseMobileItemInfoHeader">
                                        Last active:
                                    </span>
                                    <span className="purchaseMobileItemInfoText">
                                        {session.lastActive}
                                    </span>
                                </div>
                                {session.current === true ? (
                                    ""
                                ) : (
                                    <button
                                        className="sessionTerminateBtn"
                                        onClick={() =>
                                            openPopup(`Are you sure you want to end this sessions?`)
                                        }
                                    >
                                        <TerminateIcon className="baseIconSize" />
                                    </button>
                                )}
                            </div>
                        )
                    ) : loading ? (
                        Array.from({ length: 1 }).map((_, i) => (
                            <Skeleton key={i} className="transactionSkeleton" />
                        ))
                    ) : (
                        <div className="leaderboardResultsStatsContainer" key={session.id}>
                            <div className="leaderboardResultsNum sessionMobile">{session.id}</div>

                            <div
                                className={`leaderboardResultsStats sessionItem ${session.current === true ? "sessionItemCurrent" : ""}`}
                            >
                                <div className="transactionItemContainer">
                                    <div className="sessionItemImg">{session.device.img}</div>
                                    <div className="sessionItemContentDevice">
                                        <span className="sessionItemDevice">
                                            {session.device.os}
                                        </span>
                                        <span className="sessionItemIp">{session.device.ip}</span>
                                    </div>
                                </div>
                                <div className="transactionItemContainer transactionItemContainer2">
                                    {session.browser}
                                </div>
                                <div className="transactionItemContainer transactionItemContainer2">
                                    {session.location}
                                </div>
                                <div className="transactionItemContainer transactionItemContainer2">
                                    {session.lastActive}
                                </div>
                                {session.current === true ? (
                                    <button className="sessionTerminateBtnEmpty">
                                        <TerminateIcon className="baseIconSize" />
                                    </button>
                                ) : (
                                    <button
                                        className="sessionTerminateBtn"
                                        onClick={() =>
                                            openPopup(`Are you sure you want to end this sessions?`)
                                        }
                                    >
                                        <TerminateIcon className="baseIconSize" />
                                    </button>
                                )}
                            </div>
                        </div>
                    ),
                )}
                <button
                    className="sessionTerminateAllBtn"
                    onClick={() => openPopup(`Are you sure you want to end all sessions?`)}
                >
                    <TerminateIcon className="baseIconSize" />
                    <span>Terminate all sessions</span>
                </button>
            </div>
            <Confirm text={popupText} popupOpen={popupOpen} onClose={() => setPopupOpen(false)} />
        </div>
    );
}
