"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../../skeleton";
import Image from "next/image";

import { transactionData } from "@/constants/profile";

import ArrowDownIcon from "~/arrowDown";

export function TransactionTab() {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <div className="transactionContainer">
            <div className="transactionInfo">
                <h2 className="profileHeader profileHeaderTransaction">TRANSACTION</h2>
                <div className="navWrapper transactionNavWrapper">
                    <button
                        className={`scheduleGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                        onClick={toggleDropdown}
                    >
                        <span>Month</span>
                        <div
                            style={{
                                transition: "0.3s",
                                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transformOrigin: "50% 50%",
                            }}
                            className="baseIconSize"
                        >
                            <ArrowDownIcon />
                        </div>
                    </button>

                    {isOpen && (
                        <div className="navDropdown scheduleDropdown">
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 1
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 2
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 3
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className="leaderboardResults">
                <div className="leaderboardResultsStatsContainer transactionsMobileContainer">
                    <div className="leaderboardResultsNum">#</div>
                    <div className="leaderboardResultsStatsNames transactionsMobileMiniContainer">
                        <div className="leaderboardResultsStat transactionStatMobile">
                            ITEM NAME
                        </div>
                        <div className="leaderboardResultsStat transactionStatMobile transactionItemContainerMobile1">
                            PRICE
                        </div>
                        <div className="leaderboardResultsStat transactionStatMobile transactionItemContainerMobile2">
                            TIME
                        </div>
                    </div>
                </div>

                {loading
                    ? Array.from({ length: 12 }).map((_, i) => (
                          <Skeleton key={i} className="transactionSkeleton" />
                      ))
                    : transactionData.map((transaction) => (
                          <div
                              className="leaderboardResultsStatsContainer transactionMobile"
                              key={transaction.id}
                          >
                              <div className="leaderboardResultsNum">{transaction.id}</div>
                              <div className="leaderboardResultsStats transactionItem transactionMobile transactionsMobileMiniContainer">
                                  <div className="transactionItemContainer">
                                      <div className="transactionItemImgContainer">
                                          <Image
                                              src={"/assets/img/gems/gem-1.png"}
                                              width={100}
                                              height={100}
                                              alt="gem"
                                              className="transactionItemImg"
                                          />
                                          <Image
                                              src={"/assets/img/gems/gemBack.png"}
                                              width={100}
                                              height={100}
                                              alt="gem"
                                              className="transactionItemImgBack"
                                          />
                                      </div>
                                      <span className="transactionItemText">
                                          {transaction.itemPrice} Rises
                                      </span>
                                  </div>
                                  <div className="transactionItemContainer transactionItemContainer2 transactionItemContainerMobile1">
                                      $ {transaction.price}
                                  </div>
                                  <div className="transactionItemContainer transactionItemContainer2 transactionItemContainerMobile2">
                                      {transaction.time}
                                  </div>
                              </div>
                          </div>
                      ))}
            </div>
        </div>
    );
}
