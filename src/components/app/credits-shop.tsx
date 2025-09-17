"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "./skeleton";
import Image from "next/image";
import Link from "next/link";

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
                {loading ? (
                    Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className="storeItem storeRank creditsItem" />
                    ))
                ) : (
                    <>
                        <Credits
                            id="1"
                            img="/assets/img/credits/credits-1.png"
                            how={5}
                            price={5.95}
                        />
                        <Credits
                            id="2"
                            img="/assets/img/credits/credits-2.png"
                            how={10}
                            price={11.95}
                        />
                        <Credits
                            id="3"
                            img="/assets/img/credits/credits-3.png"
                            how={25}
                            price={27.95}
                            more={6}
                        />
                        <Credits
                            id="4"
                            img="/assets/img/credits/credits-4.png"
                            how={50}
                            price={54.95}
                            more={8}
                        />
                        <Credits
                            id="5"
                            img="/assets/img/credits/credits-5.png"
                            how={100}
                            price={109.95}
                            more={8}
                        />
                        <Credits
                            id="6"
                            img="/assets/img/credits/credits-6.png"
                            how={250}
                            price={269.95}
                            more={10}
                        />
                    </>
                )}
            </div>
        </div>
    );
}

function Credits({ img, how, price, more }: CreditsProps) {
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
            {more ? <span className="creditsItemMore">{more}% MORE VALUE</span> : ""}
        </div>
    );
}

type CreditsProps = {
    id: string;
    img: string;
    how: number;
    price: number;
    more?: number;
};
