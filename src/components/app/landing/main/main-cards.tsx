"use client";

import { useEffect, useState } from "react";

import type { TradeItemWithSide } from "../../types";
import Image from "next/image";

import { useResize } from "@/hooks/useResize";

import { MAIN_CONSTANTS } from "@/constants/main";

import ItemBack from "~/itemBack";

const { cardImages } = MAIN_CONSTANTS;
const FIRST_CARD_DESKTOP_SRC = "/assets/img/main-background/rust-info-1.svg";
const FIRST_CARD_MOBILE_SRC = "/assets/img/main-background/rust-info-1-mobile.svg";

export default function MainCards() {
    const [hasMounted, setHasMounted] = useState(false);
    const { isMobile } = useResize();

    useEffect(() => {
        setHasMounted(true);
    }, []);

    const firstCardSrc = hasMounted && isMobile ? FIRST_CARD_MOBILE_SRC : FIRST_CARD_DESKTOP_SRC;

    return (
        <div className="mainCards">
            <div className="mainCard mainCard-1">
                <Image
                    src={firstCardSrc}
                    width={1000}
                    height={1000}
                    alt="advantage"
                    className="mainCardImg"
                    priority
                />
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
                            priority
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
