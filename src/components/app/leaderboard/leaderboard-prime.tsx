"use client";

import { Skeleton } from "../skeleton";
import Image from "next/image";

import { leaderboardPrimeOptions } from "@/constants/leaderboard";

import styles from "./../../../../public/shared/styles/leaderboard.module.scss";

type LeaderboardPrimeProps = {
    loading: boolean;
};

export default function LeaderboardPrime({ loading }: LeaderboardPrimeProps) {
    return (
        <div className="leaderboardPrimeWrapper">
            {loading ? (
                <Skeleton className={styles.leaderboardPrimeSkeleton} />
            ) : (
                <div className={styles.leaderboardPrime}>
                    <div className={styles.leaderboardPrimeHead}>
                        <div className={styles.leaderboardPrimePriceContainer}>
                            <h3 className={styles.leaderboardPrimePriceHeader}>ALLOCATION:</h3>
                            <h3
                                className={`${styles.leaderboardPrimePriceHeader} ${styles.leaderboardPrimePrice}`}
                            >
                                250€
                            </h3>
                        </div>
                        <button className={styles.leaderboardPrimeHeadBtn}>
                            <span>Become Prime </span>
                        </button>
                    </div>

                    {leaderboardPrimeOptions.map((option) => (
                        <div className={styles.leaderboardPrimeOption} key={option.id}>
                            <Image
                                src={option.src}
                                width={50}
                                height={50}
                                alt="prime option"
                                className={styles.leaderboardPrimeOptionImg}
                            />
                            <span className={styles.leaderboardPrimeOptionName}>{option.name}</span>
                            <div className={styles.leaderboardPrimeOptionPrice}>{option.price}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
