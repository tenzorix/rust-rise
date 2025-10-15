"use client";

import Image from "next/image";

export default function BackgroundTower() {
    return (
        <Image
            src={"/assets/img/main-background/main.png"}
            width={3500}
            height={3500}
            alt="tower"
            className="mainBack-tower"
            priority
        />
    );
}
