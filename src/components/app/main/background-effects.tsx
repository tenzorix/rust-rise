"use client";

import Image from "next/image";

export default function BackgroundEffects() {
    const effects = [
        {
            src: "/assets/img/main-background/smoke-1.png",
            width: 2910,
            height: 1471,
            alt: "smoke",
            className: "mainBack-smoke-1",
        },
        {
            src: "/assets/img/main-background/smoke-2.png",
            width: 2523,
            height: 924,
            alt: "smoke",
            className: "mainBack-smoke-2",
        },
        {
            src: "/assets/img/main-background/fire.png",
            width: 1920,
            height: 432,
            alt: "fire",
            className: "mainBack-fire",
        },
    ] as const;

    return (
        <div className="effects">
            {effects.map(({ src, width, height, alt, className }) => (
                <Image
                    key={className}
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
