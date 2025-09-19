"use client";

import { useCallback, useEffect, useRef } from "react";

import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

import gsap from "gsap";
import Lenis from "lenis";

import Main from "@/components/app/main/main";
import MainBackground from "@/components/app/main/main-background";

import { useResize } from "@/hooks/useResize";

export default function Home() {
    const ctxRef = useRef(gsap.context(() => {}));
    const timelineRef = useRef(gsap.timeline({}));

    const { windowWidth, windowHeight } = useResize();

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
    }, []);

    const initAnimation = useCallback(() => {
        if (!typeof window) return;

        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // CSS UNITS IN PIXELS
        const baseFontSizeString = getComputedStyle(
            document.querySelector("html") as HTMLElement,
        ).fontSize;

        const baseFontSize = +baseFontSizeString.substring(0, baseFontSizeString.length - 2);
        const vw = windowWidth / 100;
        const vh = windowHeight / 100;
        const vhFull = window.outerHeight / 100;

        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // TIMELINE END
        let scrollTimelineEnd = "top -100%";

        if (navigator.userAgent.match(/firefox|fxios/i)) {
            scrollTimelineEnd = "top -150%";
        }

        if (window.outerWidth < 850) {
            scrollTimelineEnd = "top -1000px";
        }

        const scrollTimelineTrigger = `.animation-block`;

        ctxRef.current = gsap.context(() => {
            ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
            // GSAP TIMELINE
            timelineRef.current = gsap.timeline({
                scrollTrigger: {
                    trigger: scrollTimelineTrigger,
                    start: "top 0%",
                    end: scrollTimelineEnd,
                    scrub: 1,
                    pin: scrollTimelineTrigger,
                },
            });

            ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
            // GSAP ANIMATIONS

            if (windowWidth > 850) {
            } else {
            }
        });
    }, [windowHeight, windowWidth]);

    useEffect(() => {
        // initAnimation();

        return () => {
            ctxRef.current.revert();
        };
    }, [initAnimation]);

    useEffect(() => {
        const lenis = new Lenis({
            smoothWheel: true,
        });

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <>
            <Main />
            <MainBackground />
        </>
    );
}
