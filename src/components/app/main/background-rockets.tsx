"use client";

import Image from "next/image";

export default function BackgroundRockets() {
    const rockets = [
        {
            src: "/assets/img/main-background/rocket-1.png",
            width: 1276,
            height: 874,
            className: "mainBack-rocket-1",
        },
        {
            src: "/assets/img/main-background/rocket-2.png",
            width: 1421,
            height: 1421,
            className: "mainBack-rocket-2",
        },
        {
            src: "/assets/img/main-background/rocket-3.png",
            width: 256,
            height: 256,
            className: "mainBack-rocket-3",
        },
    ] as const;

    return (
        <div className="rockets">
            {rockets.map(({ src, width, height, className }) => (
                <Image
                    key={className}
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
