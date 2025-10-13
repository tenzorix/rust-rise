"use client";

import { useState } from "react";

import { Inventory, Item } from "./trade-inventory";

import { useTradeStore } from "@/store/use-trade-store";

import { useTotalPrice } from "@/hooks/useTotalPrice";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import { TRADE_MOBILE_TABS } from "@/constants/trade";

import SwapHorizIcon from "~/swapHoriz";

export function MobileTrade() {
    const [activeBtn, setActiveBtn] = useState<(typeof TRADE_MOBILE_TABS)[number]>(
        TRADE_MOBILE_TABS[0],
    );
    const { selected, clearAll } = useTradeStore();

    const selectedArrayMy = selected.my;
    const selectedArrayRise = selected.rise;

    const totalPriceMy = useTotalPrice(selectedArrayMy);
    const totalPriceRise = useTotalPrice(selectedArrayRise);

    const handleTrade = async () => {
        if (selectedArrayMy.length === 0 || selectedArrayRise.length === 0) {
            handleErrorToast("Please select items to trade.");
            return;
        }

        try {
            const isOk = Math.random() > 0.75;
            if (!isOk) throw new Error("Trade failed on server");

            handleSuccessToast("Trade completed successfully!");

            clearAll();
        } catch {
            handleErrorToast("Trade failed. Please try again later.");
        }
    };

    return (
        <div className="tradeContainerMobile">
            <button
                className={`tradeOfferContainerMobile ${
                    selectedArrayMy.length > 0 && selectedArrayRise.length > 0
                        ? "tradeOfferMobileGradientColor"
                        : ""
                }`}
                onClick={handleTrade}
            >
                <div className="tradeOfferMobile">
                    <span
                        className={`tradeOfferInfoHeader ${
                            selectedArrayMy.length > 0 ? "tradeOfferMobileWhiteColor" : ""
                        }`}
                    >
                        YOU OFFER
                    </span>
                    <div className="tradeOfferMobileContent">
                        <span
                            className={`tradeOfferInfoMiniPrice ${
                                selectedArrayMy.length > 0 ? "tradeOfferMobileWhiteColor" : ""
                            }`}
                        >
                            ${totalPriceMy.toFixed(2)}
                        </span>
                        <span
                            className={`tradeOfferInfoMiniCount ${
                                selectedArrayMy.length > 0 ? "tradeOfferMobileWhiteColor" : ""
                            }`}
                        >
                            {selectedArrayMy.length} items
                        </span>
                    </div>
                </div>
                <SwapHorizIcon className="tradeIconMobile" />
                <div className="tradeOfferMobile">
                    <span
                        className={`tradeOfferInfoHeader ${
                            selectedArrayRise.length > 0 ? "tradeOfferMobileWhiteColor" : ""
                        }`}
                    >
                        YOU GET
                    </span>
                    <div className="tradeOfferMobileContent">
                        <span
                            className={`tradeOfferInfoMiniPrice ${
                                selectedArrayRise.length > 0 ? "tradeOfferMobileWhiteColor" : ""
                            }`}
                        >
                            ${totalPriceRise.toFixed(2)}
                        </span>
                        <span
                            className={`tradeOfferInfoMiniCount ${
                                selectedArrayRise.length > 0 ? "tradeOfferMobileWhiteColor" : ""
                            }`}
                        >
                            {selectedArrayRise.length} items
                        </span>
                    </div>
                </div>
            </button>
            <div className="tradePickContainerMobile">
                <div className="submissionBtns tradePickBtnsMobileContainer">
                    <div className="resultsSettingsType tradePickBtnsMobile">
                        {TRADE_MOBILE_TABS.map((btn) => (
                            <button
                                key={btn}
                                className={`resultsSettingsTypeBtn tradePickBtnMobile ${
                                    activeBtn === btn ? "active" : ""
                                }`}
                                onClick={() => setActiveBtn(btn)}
                            >
                                {btn}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="tradePickItemsMobile">
                    {activeBtn === TRADE_MOBILE_TABS[0] ? (
                        <>
                            {selectedArrayMy.length === 0 && (
                                <div className="tradeChoiceContent">
                                    <span className="tradeChoiceContentHeader">
                                        Choose your skins
                                    </span>
                                    <span className="tradeChoiceContentText">
                                        Add the items you want to send from ~ items
                                    </span>
                                </div>
                            )}
                            {selectedArrayMy.length > 0 && (
                                <>
                                    <div className="tradeOfferItems">
                                        {selectedArrayMy.map((item) => (
                                            <Item
                                                key={item.id}
                                                {...item}
                                                imgSize="tradeInventoryItemMobile"
                                                side={"my"}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    ) : (
                        <>
                            {selectedArrayRise.length === 0 && (
                                <div className="tradeChoiceContent">
                                    <span className="tradeChoiceContentHeader">
                                        CHOOSE BEST SKINS
                                    </span>
                                    <span className="tradeChoiceContentText">
                                        Add the items you want to receive from 915 items
                                    </span>
                                </div>
                            )}
                            {selectedArrayRise.length > 0 && (
                                <>
                                    <div className="tradeOfferItems">
                                        {selectedArrayRise.map((item) => (
                                            <Item
                                                key={item.id}
                                                {...item}
                                                imgSize="tradeInventoryItemMobile"
                                                side={"rise"}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    )}
                </div>
            </div>
            {activeBtn === TRADE_MOBILE_TABS[0] ? (
                <Inventory title="YOUR" rise={false} isMobile={true} />
            ) : (
                <Inventory title="RISE" rise={true} isMobile={true} />
            )}
        </div>
    );
}

// TODO: много строк кода, нужно оптимизировать
