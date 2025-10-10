import type { TradeItemProps, TradeItemWithSide } from "../types";
import Image from "next/image";

import { MAIN_CONSTANTS } from "@/constants/main";

import ItemBack from "~/itemBack";
import SwapHorizIcon from "~/swapHoriz";

const toNumber = (value: TradeItemProps["price"]): number => {
    if (typeof value === "number") return value;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
};

const {
    tradeItems: { my: selectedArrayMy, rise: selectedArrayRise },
    cardImages,
    tradeChoices,
} = MAIN_CONSTANTS;

export default function MainCards() {
    const totalPriceMy = selectedArrayMy.reduce((sum, item) => sum + toNumber(item.price), 0);
    const totalPriceRise = selectedArrayRise.reduce((sum, item) => sum + toNumber(item.price), 0);
    const tradeChoiceData = {
        my: {
            items: selectedArrayMy,
            total: totalPriceMy,
            side: "my" as const,
        },
        rise: {
            items: selectedArrayRise,
            total: totalPriceRise,
            side: "rise" as const,
        },
    } as const;
    const hasTradeItems = selectedArrayRise.length > 0 && selectedArrayMy.length > 0;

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
                        {tradeChoices.map(({ key, title, className }) => {
                            const { items, total, side } = tradeChoiceData[key];
                            return (
                                <div key={key} className={className}>
                                    <div className="tradeOfferInfo">
                                        <span className="tradeOfferInfoHeader mainCardTradeColor">
                                            {title}
                                        </span>
                                        <div className="tradeOfferInfoMini mainCardTradeOfferInfoMini">
                                            <span className="tradeOfferInfoMiniPrice mainCardTradeColor">
                                                ${total.toFixed(2)}
                                            </span>
                                            <span className="tradeOfferInfoMiniCount">
                                                {items.length} items
                                            </span>
                                        </div>
                                    </div>
                                    <div className="tradeOfferItems">
                                        {items.map((item) => (
                                            <Item key={item.id} {...item} side={side} />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                        <button className={`tradeBtn tradeBtnActive mainCardTradeBtn`}>
                            <SwapHorizIcon
                                className={`tradeBtnIcon baseIconSize ${
                                    hasTradeItems ? "tradeBtnIconActive" : ""
                                }`}
                            />
                            <span>Trade</span>
                        </button>
                    </div>
                </div>
            </div>
            {cardImages.map(
                ({
                    key,
                    wrapperClassName,
                    src,
                    width,
                    height,
                    alt,
                    imageClassName = "mainCardImg",
                }) => (
                    <div key={key} className={wrapperClassName}>
                        <Image
                            src={src}
                            width={width}
                            height={height}
                            alt={alt}
                            className={imageClassName}
                        />
                    </div>
                ),
            )}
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
