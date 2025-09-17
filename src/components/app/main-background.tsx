"use client";

import { useEffect, useRef } from "react";

import Image from "next/image";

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
            <Image
                ref={towerRef}
                src={"/assets/img/main-background/main.png"}
                width={6600}
                height={6600}
                alt="tower"
                className="mainBack-tower"
            />
            <div className="rockets">
                <Image
                    ref={rocket1Ref}
                    src={"/assets/img/main-background/rocket-1.png"}
                    width={1276}
                    height={874}
                    alt="rocket"
                    className="mainBack-rocket-1"
                />
                <Image
                    ref={rocket2Ref}
                    src={"/assets/img/main-background/rocket-2.png"}
                    width={1421}
                    height={1421}
                    alt="rocket"
                    className="mainBack-rocket-2"
                />
                <Image
                    ref={rocket3Ref}
                    src={"/assets/img/main-background/rocket-3.png"}
                    width={256}
                    height={256}
                    alt="rocket"
                    className="mainBack-rocket-3"
                />
            </div>
            <div className="birds">
                <Image
                    ref={bird1Ref}
                    src={"/assets/img/main-background/bird-1.png"}
                    width={212}
                    height={108}
                    alt="bird"
                    className="mainBack-bird-1"
                />
                <Image
                    ref={bird2Ref}
                    src={"/assets/img/main-background/bird-2.png"}
                    width={401}
                    height={414}
                    alt="bird"
                    className="mainBack-bird-2"
                />
                <Image
                    ref={bird3Ref}
                    src={"/assets/img/main-background/bird-3.png"}
                    width={254}
                    height={212}
                    alt="bird"
                    className="mainBack-bird-3"
                />
            </div>
            <div className="effects">
                <Image
                    ref={smoke1Ref}
                    src={"/assets/img/main-background/smoke-1.png"}
                    width={2910}
                    height={1471}
                    alt="smoke"
                    className="mainBack-smoke-1"
                />
                <Image
                    ref={smoke2Ref}
                    src={"/assets/img/main-background/smoke-2.png"}
                    width={2523}
                    height={924}
                    alt="smoke"
                    className="mainBack-smoke-2"
                />
                <Image
                    ref={fireRef}
                    src={"/assets/img/main-background/fire.png"}
                    width={1920}
                    height={432}
                    alt="fire"
                    className="mainBack-fire"
                />
            </div>
        </div>
    );
}
