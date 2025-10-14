"use client";

import { useEffect, useState } from "react";

import type { TradeItemWithSide } from "../../types";
import Image from "next/image";

import { useResize } from "@/hooks/useResize";

import { MAIN_CONSTANTS } from "@/constants/main";

import ItemBack from "~/itemBack";

const { cardImages } = MAIN_CONSTANTS;

const toMobileSrc = (src: string) => src.replace(/(\.\w+)$/, "-mobile$1");

export default function MainCards() {
    const [hasMounted, setHasMounted] = useState(false);
    const { isMobile } = useResize();

    useEffect(() => setHasMounted(true), []);

    const useMobile = hasMounted && isMobile;

    return (
        <div className="mainCards">
            {cardImages.map(
                ({
                    key,
                    wrapperClassName,
                    src,
                    width,
                    height,
                    alt,
                    imageClassName = "mainCardImg",
                }) => {
                    const finalSrc = useMobile ? toMobileSrc(src) : src; // rust-info-*.svg → rust-info-*-mobile.svg
                    return (
                        <div key={key} className={wrapperClassName}>
                            <Image
                                src={finalSrc}
                                width={width}
                                height={height}
                                alt={alt}
                                className={imageClassName}
                                priority
                            />
                        </div>
                    );
                },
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
