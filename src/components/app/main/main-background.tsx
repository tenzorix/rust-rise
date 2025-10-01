"use client";

import BackgroundBirds from "./background-birds";
import BackgroundEffects from "./background-effects";
import BackgroundRockets from "./background-rockets";
import BackgroundTower from "./background-tower";
import MainCards from "./main-cards";
import Image from "next/image";

export default function MainBackground() {
    return (
        <div className="mainBackground">
            <BackgroundTower />
            <BackgroundRockets />
            <BackgroundBirds />
            <BackgroundEffects />
            <div className="mainSlogan">RUST RISE IS</div>
            <MainCards />
        </div>
    );
}
