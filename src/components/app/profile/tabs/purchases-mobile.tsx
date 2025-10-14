"use client";

import { useMemo } from "react";

import { Skeleton } from "../../skeleton";
import { Purchase } from "../../types";
import Image from "next/image";

export default function PurchasesMobile({
    items,
    loading,
}: {
    items: Purchase[];
    loading: boolean;
}) {
    const skeletons = useMemo(() => Array.from({ length: 12 }), []);

    if (loading) {
        return (
            <>
                {skeletons.map((_, i) => (
                    <Skeleton key={i} className="transactionMobileSkeleton" />
                ))}
            </>
        );
    }

    return (
        <>
            {items.map((purchase) => (
                <div className="purchaseContainerMobile" key={purchase.id}>
                    <div className="purchaseMobileItem">
                        <div className="transactionItemImgContainer purchaseItemImgContainer">
                            <Image
                                src={purchase.item.img}
                                width={100}
                                height={100}
                                alt="item"
                                className="transactionItemImg purchaseItemImg"
                            />
                        </div>
                        <span className="transactionItemText">{purchase.item.name}</span>
                    </div>

                    <div className="purchaseMobileItemInfoContainer">
                        <div className="purchaseMobileItemInfo">
                            <span className="purchaseMobileItemInfoHeader">Gamemode</span>
                            <span className="purchaseMobileItemInfoText">{purchase.gamemode}</span>
                        </div>
                        <div className="purchaseMobileItemInfo">
                            <span className="purchaseMobileItemInfoHeader">Price</span>
                            <div className="purchaseMobileItemInfoText">
                                <div className="transactionItemImgContainer purchaseGemImgContainer purchaseGemImgContainerMobile">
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
                                <span>{purchase.price} </span>
                            </div>
                        </div>
                    </div>

                    <div className="purchaseMobileItemInfoContainer">
                        <div className="transactionItemContainer transactionItemContainer2">
                            <div className="purchaseMobileItemInfo">
                                <span className="purchaseMobileItemInfoHeader">Recipient</span>
                                <div className="baseUser purchaseUserMobile">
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
                        </div>
                        <div className="transactionItemContainer transactionItemContainer2">
                            <div className="purchaseMobileItemInfo">
                                <span className="purchaseMobileItemInfoHeader">Buyer</span>
                                <div className="baseUser purchaseUserMobile">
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
                        </div>
                    </div>

                    <div className="purchaseMobileItemInfoContainer">
                        <div className="transactionItemContainer transactionItemContainer2">
                            <div className="purchaseMobileItemInfo">
                                <span className="purchaseMobileItemInfoHeader">Time</span>
                                <span className="purchaseMobileItemInfoText">{purchase.time}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}
