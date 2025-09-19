"use client";

import type { RefObject } from "react";

import Image from "next/image";

type BackgroundEffectsProps = {
    smoke1Ref: RefObject<HTMLImageElement>;
    smoke2Ref: RefObject<HTMLImageElement>;
    fireRef: RefObject<HTMLImageElement>;
};

export default function BackgroundEffects({
    smoke1Ref,
    smoke2Ref,
    fireRef,
}: BackgroundEffectsProps) {
    const effects = [
        {
            ref: smoke1Ref,
            src: "/assets/img/main-background/smoke-1.png",
            width: 2910,
            height: 1471,
            alt: "smoke",
            className: "mainBack-smoke-1",
        },
        {
            ref: smoke2Ref,
            src: "/assets/img/main-background/smoke-2.png",
            width: 2523,
            height: 924,
            alt: "smoke",
            className: "mainBack-smoke-2",
        },
        {
            ref: fireRef,
            src: "/assets/img/main-background/fire.png",
            width: 1920,
            height: 432,
            alt: "fire",
            className: "mainBack-fire",
        },
    ] as const;

    return (
        <div className="effects">
            {effects.map(({ ref, src, width, height, alt, className }) => (
                <Image
                    key={className}
                    ref={ref}
                    src={src}
                    width={width}
                    height={height}
                    alt={alt}
                    className={className}
                />
            ))}
        </div>
    );
}
