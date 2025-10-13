"use client";

import { useEffect, useState } from "react";

import { MobileTrade } from "./mobile-trade";
import { FilterBlock } from "./trade-filter-block";
import { Inventory, Item } from "./trade-inventory";

import { useTradeStore } from "@/store/use-trade-store";

import { useResize } from "@/hooks/useResize";
import { useTotalPrice } from "@/hooks/useTotalPrice";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import { TRADE_CATEGORIES, TRADE_TYPES } from "@/constants/trade";

import DoubleArrowIcon from "~/doubleArrow";
import SwapHorizIcon from "~/swapHoriz";
import TradeArrowIcon from "~/tradeArrow";

export default function Trade() {
    const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
    const [isTypesOpen, setIsTypesOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [selectedCategory1, setSelectedCategory1] = useState("");
    const [selectedCategory2, setSelectedCategory2] = useState("");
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

    const { windowWidth } = useResize();

    useEffect(() => {
        setIsMobile(windowWidth <= 850);
    }, [windowWidth]);

    return (
        <div className="container">
            <div className="tradeContainer">
                <div className="tradeFilterContainer">
                    <h3 className="tradeFilter">Filter</h3>
                    <FilterBlock
                        // TODO: очень много пропсов, необходимо оптимизировать
                        className="tradeTagsActiveCategoriesPc"
                        title="Categories"
                        options={TRADE_CATEGORIES}
                        isOpen={isCategoriesOpen}
                        setIsOpen={setIsCategoriesOpen}
                        selectedCategory={selectedCategory1}
                        setSelectedCategory={setSelectedCategory1}
                    />
                    <FilterBlock
                        // TODO: очень много пропсов, необходимо оптимизировать
                        className="tradeTagsActiveCategoriesPc"
                        title="Type"
                        options={TRADE_TYPES}
                        isOpen={isTypesOpen}
                        setIsOpen={setIsTypesOpen}
                        selectedCategory={selectedCategory2}
                        setSelectedCategory={setSelectedCategory2}
                    />
                </div>
                {isMobile ? <MobileTrade /> : null}
                <div className="tradeInventories">
                    <Inventory title="YOUR" rise={false} />
                    <Inventory title="RISE" rise={true} />
                </div>
                <div className="tradeChoices">
                    <div
                        className={`tradeChoice ${selectedArrayMy.length > 0 ? "tradeChoiceActiveMy" : ""}`}
                    >
                        <div className="tradeArrow">
                            <TradeArrowIcon />
                        </div>
                        {selectedArrayMy.length === 0 && (
                            <div className="tradeChoiceContent">
                                <DoubleArrowIcon />
                                <span className="tradeChoiceContentHeader">CHOOSE YOUR SKINS</span>
                                <span className="tradeChoiceContentText">
                                    Add the items you want to send from ~ items
                                </span>
                            </div>
                        )}
                        {selectedArrayMy.length > 0 && (
                            <>
                                <div className="tradeOfferInfo">
                                    <span className="tradeOfferInfoHeader">YOU OFFER</span>
                                    <div className="tradeOfferInfoMini">
                                        <span className="tradeOfferInfoMiniPrice">
                                            ${totalPriceMy.toFixed(2)}
                                        </span>
                                        <span className="tradeOfferInfoMiniCount">
                                            {selectedArrayMy.length} items
                                        </span>
                                    </div>
                                </div>
                                <div className="tradeOfferItems">
                                    {selectedArrayMy.map((item) => (
                                        <Item key={item.id} {...item} side={"my"} />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    <div
                        className={`tradeChoice tradeChoiceRise ${selectedArrayRise.length > 0 ? "tradeChoiceActiveRise" : ""}`}
                    >
                        <div className="tradeArrow">
                            <TradeArrowIcon />
                        </div>
                        {selectedArrayRise.length === 0 && (
                            <div className="tradeChoiceContent">
                                <DoubleArrowIcon />
                                <span className="tradeChoiceContentHeader">CHOOSE BEST SKINS</span>
                                <span className="tradeChoiceContentText">
                                    Add the items you want to receive from 915 items
                                </span>
                            </div>
                        )}
                        {selectedArrayRise.length > 0 && (
                            <>
                                <div className="tradeOfferInfo">
                                    <span className="tradeOfferInfoHeader">YOU GET</span>
                                    <div className="tradeOfferInfoMini">
                                        <span className="tradeOfferInfoMiniPrice">
                                            ${totalPriceRise.toFixed(2)}
                                        </span>
                                        <span className="tradeOfferInfoMiniCount">
                                            {selectedArrayRise.length} items
                                        </span>
                                    </div>
                                </div>
                                <div className="tradeOfferItems">
                                    {selectedArrayRise.map((item) => (
                                        <Item key={item.id} {...item} side={"rise"} />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    <button
                        className={`tradeBtn ${
                            selectedArrayRise.length > 0 && selectedArrayMy.length > 0
                                ? "tradeBtnActive"
                                : ""
                        }`}
                        onClick={handleTrade}
                    >
                        <SwapHorizIcon
                            className={`tradeBtnIcon baseIconSize ${
                                selectedArrayRise.length > 0 && selectedArrayMy.length > 0
                                    ? "tradeBtnIconActive"
                                    : ""
                            }`}
                        />
                        <span>Trade</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
