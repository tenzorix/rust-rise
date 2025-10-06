import type { TradeItemProps, TradeItemWithSide } from "../types";
import Image from "next/image";

import ItemBack from "~/itemBack";
import SwapHorizIcon from "~/swapHoriz";
import TradeArrowIcon from "~/tradeArrow";

const toNumber = (value: TradeItemProps["price"]): number => {
    if (typeof value === "number") return value;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
};

const selectedArrayMy: TradeItemProps[] = [
    { id: "1", imageSrc: "/assets/img/items/item-1.png", price: 23.45, name: "Jacket" },
    {
        id: "7",
        imageSrc: "/assets/img/items/item-3.png",
        price: 23.45,
        name: "Backpack",
        color: "#7EC9FF",
    },
];

const selectedArrayRise: TradeItemProps[] = [
    { id: "16", imageSrc: "/assets/img/items/item-1.png", price: 45.99, name: "Sneakers" },
    {
        id: "18",
        imageSrc: "/assets/img/items/item-3.png",
        price: 99.99,
        name: "Sunglasses",
        color: "#7EC9FF",
    },
];

export default function MainCards() {
    const totalPriceMy = selectedArrayMy.reduce((sum, item) => sum + toNumber(item.price), 0);
    const totalPriceRise = selectedArrayRise.reduce((sum, item) => sum + toNumber(item.price), 0);
    return (
        <div className="mainCards">
            <div className="mainCard mainCard-1">
                <Image
                    src={"/assets/img/main-background/rust-info-1.svg"}
                    width={1000}
                    height={1000}
                    alt="advantage"
                    className="mainCardImg"
                />
                <div className="mainCardTradeContainer">
                    <div className="tradeChoices mainCardTradeChoices">
                        <div className={`tradeChoice tradeChoiceActiveMy mainCardTradeChoice`}>
                            <>
                                <div className="tradeOfferInfo">
                                    <span className="tradeOfferInfoHeader">YOU OFFER</span>
                                    <div className="tradeOfferInfoMini mainCardTradeOfferInfoMini">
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
                        </div>
                        <div className={`tradeChoice tradeChoiceRise tradeChoiceActiveRise`}>
                            <>
                                <div className="tradeOfferInfo">
                                    <span className="tradeOfferInfoHeader">YOU GET</span>
                                    <div className="tradeOfferInfoMini mainCardTradeOfferInfoMini">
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
                        </div>
                        <button className={`tradeBtn tradeBtnActive mainCardTradeBtn`}>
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
            <div className="mainCard mainCard-2">
                <Image
                    src={"/assets/img/main-background/rust-info-2.svg"}
                    width={1000}
                    height={1000}
                    alt="advantage"
                    className="mainCardImg"
                />
            </div>
            <div className="mainCard mainCard-3">
                <Image
                    src={"/assets/img/main-background/rust-info-3.svg"}
                    width={1000}
                    height={1000}
                    alt="advantage"
                    className="mainCardImg"
                />
            </div>
            <div className="mainCard mainCard-4">
                <Image
                    src={"/assets/img/main-background/rust-info-4.svg"}
                    width={1000}
                    height={1000}
                    alt="advantage"
                    className="mainCardImg"
                />
            </div>
            <div className="mainCardCredit">
                <Image
                    src={"/assets/img/main-background/rust-info-credit.svg"}
                    width={1000}
                    height={1000}
                    alt="advantage"
                    className="mainCardImg"
                />
            </div>
        </div>
    );
}

export function Item({ imageSrc, price, name, color = "#00BC72", imgSize }: TradeItemWithSide) {
    return (
        <div className={`inventoryItem mainCardInventoryItem`}>
            <ItemBack color={color} />
            <Image
                src={imageSrc}
                width={200}
                height={200}
                className={`inventoryItemImg ${imgSize} mainCardInventoryItemImg`}
                alt={name}
            />
            <span className="inventoryItemPrice">
                {typeof price === "number" ? `$${price.toFixed(2)}` : price}
            </span>
            <span className="inventoryItemName">{name}</span>
        </div>
    );
}
