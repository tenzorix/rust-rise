"use client";

import type { RefObject } from "react";

import Image from "next/image";

type BackgroundTowerProps = {
    towerRef: RefObject<HTMLImageElement>;
};

export default function BackgroundTower({ towerRef }: BackgroundTowerProps) {
    return (
        <Image
            ref={towerRef}
            src={"/assets/img/main-background/main.png"}
            width={6600}
            height={6600}
            alt="tower"
            className="mainBack-tower"
        />
    );
}
