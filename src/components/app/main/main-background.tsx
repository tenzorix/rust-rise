"use client";

import { useEffect, useRef } from "react";

import BackgroundBirds from "./background-birds";
import BackgroundEffects from "./background-effects";
import BackgroundRockets from "./background-rockets";
import BackgroundTower from "./background-tower";

import gsap from "gsap";

import { usePreloader } from "@/store/use-preloader";

export default function MainBackground() {
    const towerRef = useRef<HTMLImageElement | null>(null);
    const smoke1Ref = useRef<HTMLImageElement | null>(null);
    const smoke2Ref = useRef<HTMLImageElement | null>(null);
    const fireRef = useRef<HTMLImageElement | null>(null);
    const rocket1Ref = useRef<HTMLImageElement | null>(null);
    const rocket2Ref = useRef<HTMLImageElement | null>(null);
    const rocket3Ref = useRef<HTMLImageElement | null>(null);
    const bird1Ref = useRef<HTMLImageElement | null>(null);
    const bird2Ref = useRef<HTMLImageElement | null>(null);
    const bird3Ref = useRef<HTMLImageElement | null>(null);
    const isLoaded = usePreloader((state) => state.isLoaded);

    useEffect(() => {
        if (!isLoaded) return;

        const tl = gsap.timeline({
            delay: 0.3,
            defaults: { duration: 2.5, force3D: true, ease: "power2.inOut" },
        });

        if (smoke2Ref.current) {
            tl.fromTo(smoke2Ref.current, { y: "-100vh" }, { y: "0vh" }, 0);
        }
        if (smoke1Ref.current) {
            tl.fromTo(smoke1Ref.current, { y: "160vh" }, { y: "0vh" }, 0);
        }
        if (fireRef.current) {
            tl.fromTo(fireRef.current, { y: "-110vh" }, { y: "0vh" }, 0);
        }
        if (towerRef.current) {
            tl.fromTo(towerRef.current, { y: "130vh" }, { y: "0vh" }, 0);
        }
        if (bird1Ref.current) {
            tl.fromTo(bird1Ref.current, { y: "100vh" }, { y: "0vh" }, 0);
        }
        if (bird2Ref.current) {
            tl.fromTo(bird2Ref.current, { y: "100vh" }, { y: "0vh" }, 0);
        }
        if (bird3Ref.current) {
            tl.fromTo(bird3Ref.current, { y: "100vh" }, { y: "0vh" }, 0);
        }
        if (rocket1Ref.current) {
            tl.fromTo(rocket1Ref.current, { y: "-100vh", x: "100vw" }, { y: "0vh", x: "0vw" }, 0);
        }
        if (rocket2Ref.current) {
            tl.fromTo(rocket2Ref.current, { y: "-140vh", x: "100vw" }, { y: "0vh", x: "0vw" }, 0);
        }
        if (rocket3Ref.current) {
            tl.fromTo(rocket3Ref.current, { y: "-120vh", x: "100vw" }, { y: "0vh", x: "0vw" }, 0);
        }

        return () => {
            tl.kill();
        };
    }, [isLoaded]);

    return (
        <div className="mainBackground">
            <BackgroundTower towerRef={towerRef} />
            <BackgroundRockets
                rocket1Ref={rocket1Ref}
                rocket2Ref={rocket2Ref}
                rocket3Ref={rocket3Ref}
            />
            <BackgroundBirds bird1Ref={bird1Ref} bird2Ref={bird2Ref} bird3Ref={bird3Ref} />
            <BackgroundEffects smoke1Ref={smoke1Ref} smoke2Ref={smoke2Ref} fireRef={fireRef} />
        </div>
    );
}
