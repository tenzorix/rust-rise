"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../../skeleton";

import { oldMessages, unreadMessages } from "@/constants/profile";

export function NotificationTab() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="notificationContainer">
            <h2 className="profileHeader">NOTIFICATIONS</h2>
            {loading ? (
                Array.from({ length: 2 }).map((_, i) => (
                    <Skeleton key={i} className="notificationsSkeleton" />
                ))
            ) : (
                <>
                    <div className="notifications">
                        <div className="notificationsType">
                            <span>Unread</span>
                            <div className="notificationsTypeUnreadLine"></div>
                        </div>
                        {unreadMessages.map((n) => (
                            <div key={n.id} className="notificationMessageUnreadContainer">
                                <div className="notificationMessageContainer">
                                    <div className="notificationMessageMiniContainer">
                                        <h4 className="notificationMessageHeader">{n.title}</h4>
                                        <span>{n.date}</span>
                                    </div>
                                    <p className="notificationMessageText">{n.text}</p>
                                </div>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="12"
                                    height="13"
                                    viewBox="0 0 12 13"
                                    fill="none"
                                >
                                    <circle cx="6" cy="6.5" r="6" fill="#ED335C" />
                                </svg>
                            </div>
                        ))}
                    </div>
                    <div className="notifications">
                        <div className="notificationsType">
                            <span>Old</span>
                            <div className="notificationsTypeUnreadLine typeOldLine"></div>
                        </div>
                        {oldMessages.map((n) => (
                            <div
                                key={n.id}
                                className="notificationMessageUnreadContainer notificationMessageOldContainer"
                            >
                                <div className="notificationMessageContainer">
                                    <div className="notificationMessageMiniContainer">
                                        <h4 className="notificationMessageHeader">{n.title}</h4>
                                        <span>{n.date}</span>
                                    </div>
                                    <p className="notificationMessageText">{n.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
