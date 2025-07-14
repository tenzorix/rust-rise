"use client";

import { useEffect, useState } from "react";

import { gsap } from "gsap";

export default function Preloader() {
    const preloaderTimeline = gsap.timeline({});

    useEffect(() => {
        gsap.to("html", { overflowY: "hidden" });
    }, []);

    const [percent, setPercent] = useState(0);

    useEffect(() => {
        const readyCheckIntercal = setInterval(() => {
            if (document.readyState === "complete") {
                setPercent(100);

                preloaderTimeline
                    .to(
                        ".preloader",
                        { duration: 0.4, autoAlpha: 0, ease: "linear", delay: 0.5 },
                        0,
                    )
                    .to("html", { duration: 0, overflowY: "visible", delay: 0.9 }, 0);

                clearInterval(readyCheckIntercal);
            } else setPercent((prev) => Math.min(prev + 1, 99));
        }, 50);
    }, [percent]);

    return (
        <div className="">
            <div className="">{percent}</div>
        </div>
    );
}
