"use client";

import { useEffect, useMemo, useState } from "react";

import { gsap } from "gsap";

import { usePreloader } from "@/store/use-preloader";

export default function Preloader() {
    const preloaderTimeline = useMemo(() => gsap.timeline({}), []);

    useEffect(() => {
        gsap.to("html", { overflowY: "hidden" });
    }, []);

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
                    .to("html", { overflowY: "visible", duration: 0 }, "<");

                clearInterval(readyCheckInterval);
            } else setPercent((prev) => Math.min(prev + 1, 99));
        }, 50);

        return () => clearInterval(readyCheckInterval);
    }, [setLoaded, preloaderTimeline]);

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
