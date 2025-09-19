"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../skeleton";
import Server from "./server";

import { SERVERS } from "@/constants/servers";

export default function Servers() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="serversContainer">
            <h1 className="serversHeader">RISE SERVERS</h1>

            {loading ? (
                <>
                    <Skeleton className="serverSkeleton" />
                    <Skeleton className="serverSkeleton" />
                    <Skeleton className="serverSkeleton" />
                </>
            ) : (
                SERVERS.map((server, index) => <Server key={index} {...server} />)
            )}
        </div>
    );
}
