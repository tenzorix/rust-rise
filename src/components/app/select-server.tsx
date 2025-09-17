"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "./skeleton";
import Link from "next/link";

import LogoIcon from "~/logo";

export default function SelectServer() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);
    return (
        <div className="selectServerSuperContainer">
            <h1 className="selectServerHeader">SELECT SERVER</h1>
            <div className="selectServerContainer">
                {loading ? (
                    Array.from({ length: 4 }).map((_, i) => (
                        <Skeleton key={i} className="selectServer" />
                    ))
                ) : (
                    <>
                        <Server
                            header="SERVER CARD"
                            text="visualizations will be created at the request of the client, based on the concepts of the servers."
                            link="/store/server"
                        />
                        <Server
                            header="SERVER CARD"
                            text="visualizations will be created at the request of the client, based on the concepts of the servers."
                            link="/store/server"
                        />
                        <Server
                            header="SERVER CARD"
                            text="visualizations will be created at the request of the client, based on the concepts of the servers."
                            link="/store/server"
                        />
                        <Server
                            header="SERVER CARD"
                            text="visualizations will be created at the request of the client, based on the concepts of the servers."
                            link="/store/server"
                        />
                    </>
                )}
            </div>
        </div>
    );
}

interface ServerProps {
    header: string;
    text: string;
    link: string;
}

function Server({ header, text, link }: ServerProps) {
    return (
        <Link href={link} className="selectServer">
            <div className="selectServerContent">
                <h2 className="selectServerContentHeader">{header}</h2>
                <p className="selectServerContentText">{text}</p>
            </div>
            <div className="selectServerShadow"></div>
            <div className="selectServerIconContainer">
                <LogoIcon color="#181010" className="selectServerIcon" />
            </div>
        </Link>
    );
}
