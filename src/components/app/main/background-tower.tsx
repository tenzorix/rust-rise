"use client";

import Image from "next/image";

export default function BackgroundTower() {
    return (
        <Image
            src={"/assets/img/main-background/main.svg"}
            width={7000}
            height={7000}
            alt="tower"
            className="mainBack-tower"
            priority
        />
    );
}
