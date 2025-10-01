"use client";

import Image from "next/image";

export default function BackgroundTower() {
    return (
        <Image
            src={"/assets/img/main-background/main.svg"}
            width={12000}
            height={12000}
            alt="tower"
            className="mainBack-tower"
            priority
        />
    );
}
