"use client";

import Image from "next/image";

export default function BackgroundBirds() {
    const birds = [
        {
            src: "/assets/img/main-background/bird-1.png",
            width: 212,
            height: 108,
            className: "mainBack-bird-1",
        },
        {
            src: "/assets/img/main-background/bird-2.png",
            width: 401,
            height: 414,
            className: "mainBack-bird-2",
        },
        {
            src: "/assets/img/main-background/bird-3.png",
            width: 254,
            height: 212,
            className: "mainBack-bird-3",
        },
    ] as const;

    return (
        <div className="birds">
            {birds.map(({ src, width, height, className }) => (
                <Image
                    key={className}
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
