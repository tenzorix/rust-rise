"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../skeleton";
import ServerCard from "./server-card";

import { SELECT_SERVER_CARDS } from "@/constants/select-server";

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
                {loading
                    ? SELECT_SERVER_CARDS.map(({ id }) => (
                          <Skeleton key={`skeleton-${id}`} className="selectServer" />
                      ))
                    : SELECT_SERVER_CARDS.map((server) => (
                          <ServerCard key={server.id} {...server} />
                      ))}
            </div>
        </div>
    );
}
