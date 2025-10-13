"use client";

import Image from "next/image";

import { MAIN_CONSTANTS } from "@/constants/main";

const effects = MAIN_CONSTANTS.backgroundEffects;
const birds = MAIN_CONSTANTS.backgroundBirds;
const rockets = MAIN_CONSTANTS.backgroundRockets;

export default function BackgroundEffects() {
    const groups = [
        { containerClass: "effects", items: effects },
        { containerClass: "birds", items: birds },
        { containerClass: "rockets", items: rockets },
    ];

    return (
        <>
            {groups.map(({ containerClass, items }) => (
                <div key={containerClass} className={containerClass}>
                    {items.map(({ src, width, height, className, alt }) => (
                        <Image
                            key={className}
                            src={src}
                            width={width}
                            height={height}
                            alt={alt}
                            className={className}
                            priority
                        />
                    ))}
                </div>
            ))}
        </>
    );
}
