"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../skeleton";
import type { CreditsProduct } from "../types";
import Image from "next/image";
import Link from "next/link";

import { SERVER_STORE_CREDITS } from "@/constants/server-store";

import SliderArrowIcon from "~/slider-arrow";

export default function CreditsShop() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="creditsShopContainer">
            <div className="tradeInventoryInfo creditsHead">
                <Link href={"/"} className="serverStoreBackBtn">
                    <SliderArrowIcon className="serverStoreBackIcon" />
                </Link>
                <h2 className="tradeInventoryInfoHeader serverStoreHeader">Rise coins shop</h2>
            </div>
            <div className="creditsContainer">
                {loading
                    ? Array.from({ length: 6 }).map((_, i) => (
                          <Skeleton key={i} className="creditsItemSkeleton" />
                      ))
                    : SERVER_STORE_CREDITS.map((product) => (
                          <Credits key={product.id} {...product} />
                      ))}
            </div>
        </div>
    );
}

function Credits({ img, how, price, more }: CreditsProduct) {
    return (
        <div className="storeItem storeRank creditsItem">
            <Image
                src={img}
                width={1000}
                height={1000}
                className="storeRankImg storeCreditsRankImg"
                alt="credits"
            />
            <div className="inventoryItemInfo creditsItemInfo">
                <span className="storeRankName">{how} CREDITS</span>
                <span className="storeItemPrice creditsItemPrice">€{price}</span>
            </div>
            {more ? <span className="creditsItemMore">{more}% MORE VALUE</span> : null}
        </div>
    );
}
