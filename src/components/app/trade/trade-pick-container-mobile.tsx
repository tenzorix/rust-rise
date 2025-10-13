import { Item } from "./trade-inventory";

import type { TradePickContainerMobileProps } from "@/components/app/types";

import { TRADE_MOBILE_TABS } from "@/constants/trade";

export function TradePickContainerMobile({
    activeTab,
    onSelectTab,
    selectedMy,
    selectedRise,
}: TradePickContainerMobileProps) {
    const isMyTabActive = activeTab === TRADE_MOBILE_TABS[0];
    const emptyState = isMyTabActive ? selectedMy.length === 0 : selectedRise.length === 0;

    return (
        <div className="tradePickContainerMobile">
            <div className="submissionBtns tradePickBtnsMobileContainer">
                <div className="resultsSettingsType tradePickBtnsMobile">
                    {TRADE_MOBILE_TABS.map((btn) => (
                        <button
                            key={btn}
                            className={`resultsSettingsTypeBtn tradePickBtnMobile ${
                                activeTab === btn ? "active" : ""
                            }`}
                            onClick={() => onSelectTab(btn)}
                        >
                            {btn}
                        </button>
                    ))}
                </div>
            </div>
            <div className="tradePickItemsMobile">
                {isMyTabActive ? (
                    <>
                        {emptyState ? (
                            <div className="tradeChoiceContent">
                                <span className="tradeChoiceContentHeader">Choose your skins</span>
                                <span className="tradeChoiceContentText">
                                    Add the items you want to send from ~ items
                                </span>
                            </div>
                        ) : (
                            <div className="tradeOfferItems">
                                {selectedMy.map((item) => (
                                    <Item
                                        key={item.id}
                                        {...item}
                                        imgSize="tradeInventoryItemMobile"
                                        side="my"
                                    />
                                ))}
                            </div>
                        )}
                    </>
                ) : (
                    <>
                        {emptyState ? (
                            <div className="tradeChoiceContent">
                                <span className="tradeChoiceContentHeader">CHOOSE BEST SKINS</span>
                                <span className="tradeChoiceContentText">
                                    Add the items you want to receive from 915 items
                                </span>
                            </div>
                        ) : (
                            <div className="tradeOfferItems">
                                {selectedRise.map((item) => (
                                    <Item
                                        key={item.id}
                                        {...item}
                                        imgSize="tradeInventoryItemMobile"
                                        side="rise"
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
