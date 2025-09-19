"use client";

import type { RefObject } from "react";

import Image from "next/image";

type BackgroundRocketsProps = {
    rocket1Ref: RefObject<HTMLImageElement>;
    rocket2Ref: RefObject<HTMLImageElement>;
    rocket3Ref: RefObject<HTMLImageElement>;
};

export default function BackgroundRockets({
    rocket1Ref,
    rocket2Ref,
    rocket3Ref,
}: BackgroundRocketsProps) {
    const rockets = [
        {
            ref: rocket1Ref,
            src: "/assets/img/main-background/rocket-1.png",
            width: 1276,
            height: 874,
            className: "mainBack-rocket-1",
        },
        {
            ref: rocket2Ref,
            src: "/assets/img/main-background/rocket-2.png",
            width: 1421,
            height: 1421,
            className: "mainBack-rocket-2",
        },
        {
            ref: rocket3Ref,
            src: "/assets/img/main-background/rocket-3.png",
            width: 256,
            height: 256,
            className: "mainBack-rocket-3",
        },
    ] as const;

    return (
        <div className="rockets">
            {rockets.map(({ ref, src, width, height, className }) => (
                <Image
                    key={className}
                    ref={ref}
                    src={src}
                    width={width}
                    height={height}
                    alt="rocket"
                    className={className}
                />
            ))}
        </div>
    );
}
