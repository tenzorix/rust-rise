"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../../skeleton";
import { PurchasesTabProps } from "../../types";
import PurchasesMobile from "./purchases-mobile";
import Image from "next/image";

import { purchasesData } from "@/constants/profile";

import ArrowDownIcon from "~/arrowDown";

export function PurchasesTab({ isMobile }: PurchasesTabProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="transactionContainer">
            <div className="transactionInfo">
                <h2 className="profileHeader profileHeaderTransaction">Purchases</h2>

                <div className="navWrapper transactionNavWrapper">
                    <button
                        className={`scheduleGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                        onClick={() => setIsOpen((p) => !p)}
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
                            <button className="navDropdownBtn" onClick={() => setIsOpen(false)}>
                                Month 1
                            </button>
                            <button className="navDropdownBtn" onClick={() => setIsOpen(false)}>
                                Month 2
                            </button>
                            <button className="navDropdownBtn" onClick={() => setIsOpen(false)}>
                                Month 3
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {isMobile ? (
                <PurchasesMobile items={purchasesData} loading={loading} />
            ) : (
                <div className="leaderboardResults">
                    <div className="leaderboardResultsStatsContainer">
                        <div className="leaderboardResultsNum">#</div>
                        <div className="leaderboardResultsStatsNames">
                            <div className="leaderboardResultsStat purchaseResultsStat">
                                PRODUCT
                            </div>
                            <div className="leaderboardResultsStat">GAMEMODE</div>
                            <div className="leaderboardResultsStat">PRICE</div>
                            <div className="leaderboardResultsStat">RECIPIENT</div>
                            <div className="leaderboardResultsStat">BUYER</div>
                            <div className="leaderboardResultsStat">TIME</div>
                        </div>
                    </div>

                    {loading
                        ? Array.from({ length: 12 }).map((_, i) => (
                              <Skeleton key={i} className="transactionSkeleton" />
                          ))
                        : purchasesData.map((purchase) => (
                              <div className="leaderboardResultsStatsContainer" key={purchase.id}>
                                  <div className="leaderboardResultsNum">{purchase.id}</div>
                                  <div className="leaderboardResultsStats purchaseItem">
                                      <div className="transactionItemContainer purchaseResultsStat">
                                          <div className="transactionItemImgContainer purchaseItemImgContainer">
                                              <Image
                                                  src={purchase.item.img}
                                                  width={100}
                                                  height={100}
                                                  alt="item"
                                                  className="transactionItemImg purchaseItemImg"
                                              />
                                          </div>
                                          <span className="transactionItemText">
                                              {purchase.item.name}
                                          </span>
                                      </div>
                                      <div className="transactionItemContainer transactionItemContainer2">
                                          {purchase.gamemode}
                                      </div>
                                      <div className="transactionItemContainer purchaseItemContainer">
                                          <div className="transactionItemImgContainer purchaseGemImgContainer">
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
                                              {purchase.price}
                                          </span>
                                      </div>
                                      <div className="transactionItemContainer transactionItemContainer2">
                                          <div className="baseUser">
                                              <div className="baseUserPhoto">
                                                  <Image
                                                      src={purchase.recipient.img}
                                                      width={32}
                                                      height={32}
                                                      alt={purchase.recipient.name}
                                                  />
                                              </div>
                                              <span>{purchase.recipient.name}</span>
                                          </div>
                                      </div>
                                      <div className="transactionItemContainer transactionItemContainer2">
                                          <div className="baseUser">
                                              <div className="baseUserPhoto">
                                                  <Image
                                                      src={purchase.buyer.img}
                                                      width={32}
                                                      height={32}
                                                      alt={purchase.buyer.name}
                                                  />
                                              </div>
                                              <span>{purchase.buyer.name}</span>
                                          </div>
                                      </div>
                                      <div className="transactionItemContainer transactionItemContainer2">
                                          {purchase.time}
                                      </div>
                                  </div>
                              </div>
                          ))}
                </div>
            )}
        </div>
    );
}
