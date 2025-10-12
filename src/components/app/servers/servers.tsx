"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../skeleton";
import Server from "./server";

import { SERVERS } from "@/constants/servers";

import styles from "../../../../public/shared/styles/servers.module.scss";

export default function Servers() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={styles.serversContainer}>
            <h1 className={styles.serversHeader}>RISE SERVERS</h1>

            {loading ? (
                <>
                    <Skeleton className={styles.serverSkeleton} />
                    <Skeleton className={styles.serverSkeleton} />
                    <Skeleton className={styles.serverSkeleton} />
                </>
            ) : (
                SERVERS.map((server, index) => <Server key={index} {...server} />)
            )}
        </div>
    );
}
