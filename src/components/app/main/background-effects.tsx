"use client";

import Image from "next/image";

import { MAIN_CONSTANTS } from "@/constants/main";

const effects = MAIN_CONSTANTS.backgroundEffects;

export default function BackgroundEffects() {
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
