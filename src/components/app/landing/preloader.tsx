"use client";

import { useEffect, useMemo, useState } from "react";

import { gsap } from "gsap";

import { usePreloader } from "@/store/use-preloader";

export default function Preloader({
    applyScrollLock,
}: {
    applyScrollLock: (isPreloaderReady?: boolean) => void;
}) {
    const preloaderTimeline = useMemo(() => gsap.timeline({}), []);

    const [percent, setPercent] = useState(0);
    const setLoaded = usePreloader((state) => state.setLoaded);

    useEffect(() => {
        const readyCheckInterval = setInterval(() => {
            if (document.readyState === "complete") {
                setPercent(100);
                setLoaded(true);

                preloaderTimeline
                    .to(".preloaderProgressFill", { width: "100%", duration: 0.3 })
                    .to(".preloader", {
                        y: "-100%",
                        duration: 2.5,
                        ease: "power2.inOut",
                    })
                    .to(
                        ".preloader",
                        {
                            backgroundColor: "transparent",
                            duration: 0,
                        },
                        "<",
                    )
                    .to("html", { overflowY: "visible", delay: 2.8, duration: 0 }, "<")
                    .fromTo(
                        ".mainBack-tower",
                        { y: "130vh" },
                        {
                            y: "0vh",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                            onComplete: () => {
                                console.log("applyScrollLock");
                                applyScrollLock(true);
                            },
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-bird-1",
                        { y: "100vh" },
                        {
                            y: "0vh",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-bird-2",
                        { y: "100vh" },
                        {
                            y: "0vh",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-bird-3",
                        { y: "100vh" },
                        {
                            y: "0vh",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-rocket-1",
                        { y: "-100vh", x: "100vw" },
                        {
                            y: "0vh",
                            x: "0vw",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-rocket-2",
                        { y: "-140vh", x: "100vw" },
                        {
                            y: "0vh",
                            x: "0vw",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-rocket-3",
                        { y: "-120vh", x: "100vw" },
                        {
                            y: "0vh",
                            x: "0vw",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-tower",
                        { y: "130vh" },
                        {
                            y: "0vh",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainContent",
                        { y: "100vh" },
                        {
                            y: "0vh",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-smoke-2",
                        { y: "-100vh" },
                        {
                            y: "0vh",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-smoke-1",
                        { y: "160vh" },
                        {
                            y: "0vh",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    )
                    .fromTo(
                        ".mainBack-fire",
                        {
                            y: "-110vh",
                        },
                        {
                            y: "0vh",
                            duration: 2.5,
                            delay: 0.3,
                            force3D: true,
                            ease: "power2.inOut",
                        },
                        0,
                    );

                clearInterval(readyCheckInterval);
            } else {
                setPercent((prev) => Math.min(prev + 1, 99));
            }
        }, 50);

        return () => clearInterval(readyCheckInterval);
    }, []);

    return (
        <div className="preloader">
            <div className="preloaderPercent">{percent}%</div>
            <div className="preloaderProgress">
                <div
                    className="preloaderProgressFill"
                    style={{ width: `${5 + (percent * 95) / 100}%` }}
                ></div>
            </div>
        </div>
    );
}
