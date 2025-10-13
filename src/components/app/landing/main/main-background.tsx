"use client";

import BackgroundEffects from "./background-effects";
import BackgroundTower from "./background-tower";
import MainCards from "./main-cards";

export default function MainBackground() {
    return (
        <div className="mainBackground">
            <BackgroundTower />
            <BackgroundEffects />
            <div className="mainSlogan">RUST RISE IS</div>
            <MainCards />
        </div>
    );
}
