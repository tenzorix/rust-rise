"use client";

import { Skeleton } from "../skeleton";
import Image from "next/image";

import { leaderboardPrimeOptions } from "@/constants/leaderboard";

type LeaderboardPrimeProps = {
    loading: boolean;
};

export default function LeaderboardPrime({ loading }: LeaderboardPrimeProps) {
    return (
        <div className="leaderboardPrimeWrapper">
            {loading ? (
                <Skeleton className="leaderboardPrimeSkeleton" />
            ) : (
                <div className="leaderboardPrime">
                    <div className="leaderboardPrimeHead">
                        <div className="leaderboardPrimePriceContainer">
                            <h3 className="leaderboardPrimePriceHeader">ALLOCATION:</h3>
                            <h3 className="leaderboardPrimePriceHeader leaderboardPrimePrice">
                                250€
                            </h3>
                        </div>
                        <button className="leaderboardPrimeHeadBtn">
                            <span>Become Prime </span>
                        </button>
                    </div>

                    {leaderboardPrimeOptions.map((option) => (
                        <div className="leaderboardPrimeOption" key={option.id}>
                            <Image
                                src={option.src}
                                width={50}
                                height={50}
                                alt="prime option"
                                className="leaderboardPrimeOptionImg"
                            />
                            <span className="leaderboardPrimeOptionName">{option.name}</span>
                            <div className="leaderboardPrimeOptionPrice">{option.price}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
