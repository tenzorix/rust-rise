"use client";

import Image from "next/image";

import { MAIN_CONSTANTS } from "@/constants/main";

const rockets = MAIN_CONSTANTS.backgroundRockets;

export default function BackgroundRockets() {
    return (
        <div className="rockets">
            {rockets.map(({ src, width, height, className, alt }) => (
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
