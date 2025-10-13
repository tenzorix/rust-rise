"use client";

import Image from "next/image";

import { MAIN_CONSTANTS } from "@/constants/main";

const birds = MAIN_CONSTANTS.backgroundBirds;

export default function BackgroundBirds() {
    return (
        <div className="birds">
            {birds.map(({ src, width, height, className, alt }) => (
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

// TODO: аналогичен компонентам background-effects.tsx и background-rockets.tsx. Можно объединить в один.
