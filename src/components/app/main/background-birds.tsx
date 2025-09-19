"use client";

import type { RefObject } from "react";

import Image from "next/image";

type BackgroundBirdsProps = {
    bird1Ref: RefObject<HTMLImageElement>;
    bird2Ref: RefObject<HTMLImageElement>;
    bird3Ref: RefObject<HTMLImageElement>;
};

export default function BackgroundBirds({ bird1Ref, bird2Ref, bird3Ref }: BackgroundBirdsProps) {
    const birds = [
        {
            ref: bird1Ref,
            src: "/assets/img/main-background/bird-1.png",
            width: 212,
            height: 108,
            className: "mainBack-bird-1",
        },
        {
            ref: bird2Ref,
            src: "/assets/img/main-background/bird-2.png",
            width: 401,
            height: 414,
            className: "mainBack-bird-2",
        },
        {
            ref: bird3Ref,
            src: "/assets/img/main-background/bird-3.png",
            width: 254,
            height: 212,
            className: "mainBack-bird-3",
        },
    ] as const;

    return (
        <div className="birds">
            {birds.map(({ ref, src, width, height, className }) => (
                <Image
                    key={className}
                    ref={ref}
                    src={src}
                    width={width}
                    height={height}
                    alt="bird"
                    className={className}
                />
            ))}
        </div>
    );
}
