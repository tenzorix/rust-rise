"use client";

import { useCallback, useEffect, useRef } from "react";

import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

import gsap from "gsap";
import Lenis from "lenis";

import Main from "@/components/app/main/main";

import { usePreloader } from "@/store/use-preloader";

import { useResize } from "@/hooks/useResize";

export default function Home() {
    const scrollCtxRef = useRef<gsap.Context | null>(null);
    const scrollTimelineRef = useRef<gsap.core.Timeline | null>(null);

    const introCtxRef = useRef<gsap.Context | null>(null);
    const introTimelineRef = useRef<gsap.core.Timeline | null>(null);

    const { windowWidth, windowHeight } = useResize();
    const isLoaded = usePreloader((s) => s.isLoaded);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
    }, []);

    const initScrollAnimations = useCallback(() => {
        if (typeof window === "undefined" || typeof document === "undefined") return;

        const vw = windowWidth / 100;
        const vh = windowHeight / 100;

        // ScrollTrigger end
        let scrollTimelineEnd = "top -100%";
        if (navigator.userAgent.match(/firefox|fxios/i)) scrollTimelineEnd = "top -150%";
        if (window.outerWidth < 850) scrollTimelineEnd = "top -1000px";

        const scrollTimelineTrigger = `.animation-block`;

        // ограничиваем контекст
        const scope = document.querySelector(".animation-block") ?? document.body;

        scrollCtxRef.current?.revert();
        scrollCtxRef.current = gsap.context(() => {
            scrollTimelineRef.current?.kill();
            scrollTimelineRef.current = gsap.timeline({
                scrollTrigger: {
                    trigger: scrollTimelineTrigger,
                    start: "top 0%",
                    end: scrollTimelineEnd,
                    scrub: 1,
                    pin: scrollTimelineTrigger,
                },
                defaults: { ease: "none" },
            });

            const timeline = scrollTimelineRef.current;
            if (!timeline) return;

            gsap.set(".mainBack-tower", { transformOrigin: "50% 0%" });

            if (windowWidth > 850) {
                timeline
                    .add("main")
                    .to(".mainContent", { y: -40 * vh, duration: 1 }, "main")
                    .to(".mainBack-bird-1", { x: 20 * vw, duration: 1, scale: 0.33 }, "main")
                    .to(
                        ".mainBack-bird-2",
                        { x: 0 * vw, y: -55 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-bird-3",
                        { x: -30 * vw, y: 10 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-rocket-1",
                        { x: -15 * vw, y: 0 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-rocket-2",
                        { x: -40 * vw, y: 50 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-rocket-3",
                        { x: -20 * vw, y: 50 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-fire",
                        { x: -20 * vw, y: 0 * vh, duration: 1, scale: 0.4 },
                        "main",
                    )
                    .to(
                        ".mainBack-smoke-1",
                        { x: -50 * vw, y: 0 * vh, duration: 1, scale: 0.75 },
                        "main",
                    )
                    .to(
                        ".mainBack-smoke-2",
                        { x: -75 * vw, y: -30 * vh, duration: 1, scale: 0.75 },
                        "main",
                    )
                    .to(".mainSlogan", { y: -85 * vh, duration: 1, opacity: 0.3 }, "main")
                    .to(".mainCard-1", { y: -62 * vh, duration: 0.75 }, "main")
                    .to(".mainCard-2", { y: -62 * vh, duration: 0.85 }, "main")
                    .to(".mainCard-3", { y: -62 * vh, duration: 0.95 }, "main")
                    .to(".mainCard-4", { y: -62 * vh, duration: 1 }, "main")
                    .to(".mainCardCredit", { y: -62 * vh, duration: 0.8 }, "main")
                    .to(
                        ".mainBack-tower",
                        {
                            scale: 0.3,
                            x: -42 * vw,
                            y: 45 * vh,
                            transformOrigin: "50% 0%",
                            force3D: true,
                            duration: 1,
                        },
                        "main",
                    );
            } else {
                // mobile-only
            }
        }, scope);
    }, [windowHeight, windowWidth]);

    useEffect(() => {
        initScrollAnimations();
        return () => {
            scrollCtxRef.current?.revert();
            scrollTimelineRef.current?.kill();
        };
    }, [initScrollAnimations]);

    // Intro-анимации (фон + контент) — по классам
    useEffect(() => {
        if (!isLoaded) return;

        const scope = document.body;

        introCtxRef.current?.revert();
        introCtxRef.current = gsap.context(() => {
            introTimelineRef.current?.kill();
            const tl = gsap.timeline({
                delay: 0.3,
                defaults: { duration: 2.5, force3D: true, ease: "power2.inOut" },
            });
            introTimelineRef.current = tl;

            const add = (target: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
                tl.fromTo(target, from, to, 0);
            };

            add(".mainBack-smoke-2", { y: "-100vh" }, { y: "0vh" });
            add(".mainBack-smoke-1", { y: "160vh" }, { y: "0vh" });
            add(".mainBack-fire", { y: "-110vh" }, { y: "0vh" });
            add(".mainBack-tower", { y: "130vh" }, { y: "0vh" });
            add(".mainBack-bird-1", { y: "100vh" }, { y: "0vh" });
            add(".mainBack-bird-2", { y: "100vh" }, { y: "0vh" });
            add(".mainBack-bird-3", { y: "100vh" }, { y: "0vh" });
            add(".mainBack-rocket-1", { y: "-100vh", x: "100vw" }, { y: "0vh", x: "0vw" });
            add(".mainBack-rocket-2", { y: "-140vh", x: "100vw" }, { y: "0vh", x: "0vw" });
            add(".mainBack-rocket-3", { y: "-120vh", x: "100vw" }, { y: "0vh", x: "0vw" });
            add(".mainContent", { y: "100vh" }, { y: "0vh" });
        }, scope);

        return () => {
            introCtxRef.current?.revert();
            introTimelineRef.current?.kill();
        };
    }, [isLoaded]);

    // Lenis
    useEffect(() => {
        const lenis = new Lenis({ smoothWheel: true });
        const updateScrollTrigger = () => ScrollTrigger.update();
        lenis.on("scroll", updateScrollTrigger);

        const raf = (time: number) => {
            lenis.raf(time);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);

        return () => {
            lenis.off("scroll", updateScrollTrigger);
            lenis.destroy();
        };
    }, []);

    return (
        <>
            <Main />
            <div className="gsapExam"></div>
        </>
    );
}
