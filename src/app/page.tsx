"use client";

import { useCallback, useEffect, useRef } from "react";

import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

import gsap from "gsap";
import Lenis from "lenis";

import Footer from "@/components/app/footer";
import LandingReviews from "@/components/app/landing/landing-reviews";
import LandingServers from "@/components/app/landing/landing-servers";
import MainDown from "@/components/app/landing/main-down";
import Main from "@/components/app/landing/main/main";
import PlayToEarn from "@/components/app/landing/play-to-earn";
import Preloader from "@/components/app/landing/preloader";

import { usePreloader } from "@/store/use-preloader";

import { useResize } from "@/hooks/useResize";

export default function Home() {
    const scrollCtxRef = useRef<gsap.Context | null>(null);
    const scrollTimelineRef = useRef<gsap.core.Timeline | null>(null);
    const introCtxRef = useRef<gsap.Context | null>(null);
    const introTimelineRef = useRef<gsap.core.Timeline | null>(null);
    const lenisRef = useRef<Lenis | null>(null);
    const introDoneRef = useRef(false);
    const firstSecondOverRef = useRef(false);
    const isLoaded = usePreloader((s) => s.isLoaded);

    const applyScrollLock = useCallback(() => {
        const shouldLock = !isLoaded || !introDoneRef.current || !firstSecondOverRef.current;
        const html = document.documentElement;
        html.classList.toggle("no-scroll", shouldLock);
        if (shouldLock) lenisRef.current?.stop();
        else {
            lenisRef.current?.start();
            ScrollTrigger.refresh();
        }
    }, [isLoaded]);

    const { windowWidth, windowHeight } = useResize();

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
    }, []);

    useEffect(() => {
        if (typeof window === "undefined") return;

        const { scrollRestoration } = window.history;
        window.history.scrollRestoration = "manual";
        window.scrollTo(0, 0);

        return () => {
            window.history.scrollRestoration = scrollRestoration ?? "auto";
        };
    }, []);

    const initScrollAnimations = useCallback(() => {
        if (typeof window === "undefined" || typeof document === "undefined") return;

        const vw = windowWidth / 100;
        const vh = windowHeight / 100;

        // ScrollTrigger end
        let scrollTimelineEnd = "top -600%";
        if (navigator.userAgent.match(/firefox|fxios/i)) scrollTimelineEnd = "top -600%";
        if (window.outerWidth < 850) scrollTimelineEnd = "top -4500px";

        const scrollTimelineTrigger = `.animation-block`;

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
                defaults: { ease: "none", overwrite: "auto" },
            });

            const timeline = scrollTimelineRef.current;
            if (!timeline) return;

            gsap.set(".mainDownBackground", { autoAlpha: 0 });
            gsap.set(".mainDownBackLogoImg", { autoAlpha: 0 });
            gsap.set(".landingServersBackImg1", { autoAlpha: 0 });
            gsap.set(".landingServersBackImg2", { autoAlpha: 0 });

            if (windowWidth > 850) {
                timeline
                    .add("main")
                    .to(".mainContent", { y: -60 * vh, duration: 1 }, "main")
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
                            duration: 1,
                        },
                        "main",
                    )
                    .add("second")
                    .to(
                        ".mainBack-tower",
                        {
                            y: 30 * vh,
                            opacity: 0,
                            duration: 1,
                        },
                        "second",
                    )
                    .to(
                        ".mainBack-bird-1",
                        {
                            y: -10 * vh,
                            opacity: 0,
                            duration: 1,
                        },
                        "second",
                    )
                    .to(
                        ".mainBack-bird-2",
                        {
                            y: -90 * vh,
                            opacity: 0,
                            duration: 1,
                        },
                        "second",
                    )
                    .to(
                        ".mainBack-bird-3",
                        {
                            y: -10 * vh,
                            opacity: 0,
                            duration: 1,
                        },
                        "second",
                    )
                    .to(".mainCard-1", { y: -150 * vh, duration: 1 }, "second")
                    .to(".mainCard-2", { y: -150 * vh, duration: 0.95 }, "second")
                    .to(".mainCard-3", { y: -150 * vh, duration: 0.85 }, "second")
                    .to(".mainCard-4", { y: -150 * vh, duration: 0.75 }, "second")
                    .to(".mainCardCredit", { y: -150 * vh, duration: 0.9 }, "second")
                    .to(
                        ".mainBack-rocket-1",
                        { x: -25 * vw, y: 20 * vh, duration: 1, opacity: 0 },
                        "second",
                    )
                    .to(
                        ".mainBack-rocket-2",
                        { x: -50 * vw, y: 70 * vh, duration: 1, opacity: 0 },
                        "second",
                    )
                    .to(
                        ".mainBack-rocket-3",
                        { x: -30 * vw, y: 70 * vh, duration: 1, opacity: 0 },
                        "second",
                    )
                    .to(
                        ".mainBack-fire",
                        { x: -20 * vw, y: -40 * vh, duration: 1, opacity: 0 },
                        "second",
                    )
                    .to(
                        ".mainBack-smoke-1",
                        { x: -50 * vw, y: -30 * vh, duration: 1, opacity: 0 },
                        "second",
                    )
                    .to(
                        ".mainBack-smoke-2",
                        { x: -75 * vw, y: -60 * vh, duration: 1, opacity: 0 },
                        "second",
                    )
                    .to(".mainSlogan", { y: -145 * vh, duration: 1, opacity: 0 }, "second")
                    .add("landing-intro", "-=0.45")
                    .to(
                        ".landingServersBackImg1",
                        { x: 100 * vw, autoAlpha: 1, duration: 1 },
                        "landing-intro",
                    )
                    .to(
                        ".landingServersBackImg2",
                        { x: -100 * vw, autoAlpha: 1, duration: 1 },
                        "landing-intro",
                    )
                    .from(".landingServersText", { y: 20 * vh, duration: 1 }, "landing-intro")
                    .from(
                        ".landingServersImg",
                        { y: 110 * vh, rotate: 0, duration: 1 },
                        "landing-intro",
                    )
                    .from(".landingServersBigCard", { y: 210 * vh, duration: 1 }, "landing-intro")
                    .from(
                        ".landingServersSmallCard1",
                        { y: 200 * vh, duration: 1 },
                        "landing-intro",
                    )
                    .from(
                        ".landingServersSmallCard2",
                        { y: 100 * vh, duration: 1 },
                        "landing-intro",
                    )
                    .add("landing-cards")
                    .to(
                        ".landingServersImg",
                        { y: -10 * vh, scale: 1.1, rotate: 15, duration: 1 },
                        "landing-cards",
                    )
                    .to(".landingServersBigCard", { y: -100 * vh, duration: 1 }, "landing-cards")
                    .to(".landingServersSmallCard1", { y: -140 * vh, duration: 1 }, "landing-cards")
                    .to(
                        ".landingServersSmallCard2",
                        { y: -140 * vh, duration: 0.6 },
                        "landing-cards",
                    )
                    .from(".landingServersBigCard2", { y: 210 * vh, duration: 1 }, "landing-cards")
                    .from(
                        ".landingServersSmallCard3",
                        { y: 200 * vh, duration: 1 },
                        "landing-cards",
                    )
                    .from(
                        ".landingServersSmallCard4",
                        { y: 100 * vh, duration: 1 },
                        "landing-cards",
                    )
                    .add("pte")
                    .to(".landingServersText", { y: -100 * vh, duration: 0.75 }, "pte")
                    .to(".landingServersImg", { y: -120 * vh, duration: 1 }, "pte")
                    .to(".landingServersBigCard2", { y: -100 * vh, duration: 1 }, "pte")
                    .to(".landingServersSmallCard3", { y: -100 * vh, duration: 0.4 }, "pte")
                    .to(".landingServersSmallCard4", { y: -100 * vh, duration: 0.4 }, "pte")
                    .to(".pteWordsContainer", { y: -100 * vh, duration: 1 }, "pte")
                    .to(".pteMainDollar1Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteMainDollar2Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteMainDollar3Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteDollar1Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteDollar2Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteMainContainer", { y: -100 * vh, duration: 1 }, "pte")
                    .add("reviews")
                    .to(".pteMainContainer", { y: -220 * vh, duration: 0.8 }, "reviews")
                    .to(".pteWordsContainer", { y: -200 * vh, duration: 1 }, "reviews")
                    .to(".pteMainDollar1Img", { y: 20 * vh, duration: 1 }, "reviews")
                    .to(".pteMainDollar2Img", { y: 10 * vh, duration: 1 }, "reviews")
                    .to(".pteMainDollar3Img", { y: -10 * vh, duration: 1 }, "reviews")
                    .to(".pteDollar1Img", { y: 10 * vh, duration: 1 }, "reviews")
                    .to(".pteDollar2Img", { y: -5 * vh, duration: 1 }, "reviews")
                    .to(".pteMainCredit6Img", { y: 30 * vh, duration: 1 }, "reviews")
                    .to(".pteMainCredit1Img", { y: -10 * vh, x: -5 * vh, duration: 1 }, "reviews")
                    .to(".pteMainCredit2Img", { y: 10 * vh, duration: 1 }, "reviews")
                    .to(".pteMainCredit3Img", { y: -20 * vh, duration: 1 }, "reviews")
                    .to(".pteMainCredit4Img", { y: -5 * vh, duration: 1 }, "reviews")
                    .to(".pteMainCredit5Img", { y: 10 * vh, duration: 1 }, "reviews")
                    .to(".landingReviewsContainer", { y: 10 * vh, duration: 1 }, "reviews")
                    .to(
                        ".landingReviewsColumn2",
                        { paddingTop: `${27}rem`, duration: 0.7 },
                        "reviews",
                    )
                    .add("reviews-second")
                    .to(".landingReviewsContainer", { y: -125 * vh, duration: 1 }, "reviews-second")
                    .add("main-down", "-=1")
                    .to(".landingReviewsContainer", { y: -220 * vh, duration: 1 }, "main-down")
                    .to(
                        ".landingServersBackImg1",
                        { x: -100 * vw, autoAlpha: 0, duration: 1 },
                        "main-down",
                    )
                    .to(
                        ".landingServersBackImg2",
                        { x: 100 * vw, autoAlpha: 0, duration: 1 },
                        "main-down",
                    )
                    .to(".mainDownBackground", { autoAlpha: 1, duration: 1 }, "main-down")
                    .to(
                        ".mainDownBackLogoImg",
                        { autoAlpha: 0.4, y: -110 * vh, duration: 1 },
                        "main-down",
                    )
                    .to(".mainDownBack", { y: -100 * vh, duration: 1 }, "main-down")
                    .to(".mainDownBackDoor", { y: 0 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .to(".mainDownBackMan", { y: 0 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .to(".mainDownContent", { y: 0 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .to(".mainDownBackSmoke2", { y: 0 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .to(".mainDownBackSmoke3", { y: 0 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .add("footer")
                    .to(".mainDownBackSmoke2", { y: -10 * vh, duration: 1 }, "footer")
                    .to(".mainDownBackSmoke3", { y: -10 * vh, duration: 1 }, "footer")
                    .to(".mainDownBackLogoImg", { y: -170 * vh, duration: 1 }, "footer")
                    .to(".mainDownBackDoor", { y: -25 * vh, x: 0 * vw, duration: 1 }, "footer")
                    .to(".mainDownBackMan", { y: -25 * vh, x: 0 * vw, duration: 1 }, "footer")
                    .to(".mainDownContent", { y: -25 * vh, x: 0 * vw, duration: 1 }, "footer")
                    .to(".footerContainer", { y: 0 * vh, x: 0 * vw, duration: 1 }, "footer");
            } else {
                timeline
                    .add("main")
                    .to(".mainContent", { y: -60 * vh, duration: 1 }, "main")
                    .to(
                        ".mainBack-bird-1",
                        { x: 29 * vw, y: 0 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-bird-2",
                        { x: 35 * vw, y: -22 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-bird-3",
                        { x: -10 * vw, y: 0 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-rocket-1",
                        { x: 5 * vw, y: 0 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-rocket-2",
                        { x: -50 * vw, y: 25 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-rocket-3",
                        { x: -21 * vw, y: 5 * vh, duration: 1, scale: 0.33 },
                        "main",
                    )
                    .to(
                        ".mainBack-fire",
                        { x: -50 * vw, y: 0 * vh, duration: 1, scale: 0.4 },
                        "main",
                    )
                    .to(
                        ".mainBack-smoke-1",
                        { x: -50 * vw, y: 0 * vh, duration: 1, scale: 0.75 },
                        "main",
                    )
                    .to(
                        ".mainBack-smoke-2",
                        { x: -20 * vw, y: 0 * vh, duration: 1, scale: 0.75 },
                        "main",
                    )
                    .to(".mainSlogan", { y: -88 * vh, duration: 1, opacity: 0.3 }, "main")
                    .to(".mainCards", { y: -68 * vh, duration: 1 }, "main")
                    .to(
                        ".mainBack-tower",
                        {
                            scale: 0.4,
                            x: -22 * vw,
                            y: 19 * vh,
                            transformOrigin: "50% 0%",
                            duration: 1,
                        },
                        "main",
                    )
                    .add("main-cards")
                    .to(".mainSlogan", { y: -90 * vh, duration: 1 }, "main-cards")
                    .to(".mainCards", { x: -283 * vw, duration: 1 }, "main-cards")
                    .to(
                        ".mainBack-bird-1",
                        {
                            x: 60 * vw,
                            duration: 1,
                        },
                        "main-cards",
                    )
                    .to(".mainBack-rocket-1", { x: -8 * vw, y: 7 * vh, duration: 1 }, "main-cards")
                    .to(
                        ".mainBack-rocket-2",
                        { x: -17 * vw, y: 27 * vh, duration: 1 },
                        "main-cards",
                    )
                    .to(
                        ".mainBack-rocket-3",
                        { x: -30 * vw, y: 10 * vh, duration: 1 },
                        "main-cards",
                    )
                    .add("main-outro")
                    .to(".mainCards", { y: -180 * vh, duration: 1 }, "main-outro")
                    .to(
                        ".mainBack-tower",
                        {
                            y: -20 * vh,
                            opacity: 0,
                            duration: 1,
                        },
                        "main-outro",
                    )
                    .to(
                        ".mainBack-bird-1",
                        {
                            y: -20 * vh,
                            opacity: 0,
                            duration: 1,
                        },
                        "main-outro",
                    )
                    .to(
                        ".mainBack-bird-2",
                        {
                            y: -90 * vh,
                            opacity: 0,
                            duration: 1,
                        },
                        "main-outro",
                    )
                    .to(
                        ".mainBack-bird-3",
                        {
                            y: -20 * vh,
                            opacity: 0,
                            duration: 1,
                        },
                        "main-outro",
                    )
                    .to(".mainCardCredit", { y: -150 * vh, duration: 0.9 }, "main-outro")
                    .to(
                        ".mainBack-rocket-1",
                        { x: -25 * vw, y: 20 * vh, duration: 1, opacity: 0 },
                        "main-outro",
                    )
                    .to(
                        ".mainBack-rocket-2",
                        { x: -50 * vw, y: 70 * vh, duration: 1, opacity: 0 },
                        "main-outro",
                    )
                    .to(
                        ".mainBack-rocket-3",
                        { x: -50 * vw, y: 40 * vh, duration: 1, opacity: 0 },
                        "main-outro",
                    )
                    .to(
                        ".mainBack-fire",
                        { x: -20 * vw, y: -40 * vh, duration: 1, opacity: 0 },
                        "main-outro",
                    )
                    .to(
                        ".mainBack-smoke-1",
                        { x: -50 * vw, y: -30 * vh, duration: 1, opacity: 0 },
                        "main-outro",
                    )
                    .to(
                        ".mainBack-smoke-2",
                        { x: -75 * vw, y: -60 * vh, duration: 1, opacity: 0 },
                        "main-outro",
                    )
                    .to(".mainSlogan", { y: -145 * vh, duration: 1, opacity: 0 }, "main-outro")
                    .add("landing-intro")
                    .to(".landingServersContainer", { y: 20 * vh, duration: 1 }, "landing-intro")
                    .to(".landingServersText", { y: -150 * vh, duration: 1 }, "landing-intro")
                    .to(
                        ".landingServersBackImg1",
                        { x: 100 * vw, autoAlpha: 1, duration: 1 },
                        "landing-intro",
                    )
                    .to(
                        ".landingServersBackImg2",
                        { x: -100 * vw, autoAlpha: 1, duration: 1 },
                        "landing-intro",
                    )
                    .to(
                        ".landingServersImg",
                        { x: -5 * vw, y: -105 * vh, rotate: 0, duration: 1 },
                        "landing-intro",
                    )
                    .to(".landingServersBigCard", { y: -150 * vh, duration: 1 }, "landing-intro")
                    .to(
                        ".landingServersSmallCardContainer",
                        { y: -95 * vh, duration: 1 },
                        "landing-intro",
                    )
                    .to(".landingServersSmallCard1", { y: -30 * vh, duration: 1 }, "landing-intro")
                    .to(".landingServersSmallCard2", { y: -50 * vh, duration: 1 }, "landing-intro")
                    .add("landing-cards")
                    .to(
                        ".landingServersImg",
                        { y: -100 * vh, rotate: 30, duration: 1 },
                        "landing-cards",
                    )
                    .to(".landingServersBigCard", { y: -285 * vh, duration: 1 }, "landing-cards")
                    .to(
                        ".landingServersSmallCardContainer",
                        { y: -195 * vh, duration: 1 },
                        "landing-cards",
                    )
                    .to(".landingServersSmallCard1", { y: -80 * vh, duration: 1 }, "landing-cards")
                    .to(".landingServersSmallCard2", { y: -100 * vh, duration: 1 }, "landing-cards")
                    .to(".landingServersBigCard2", { y: -150 * vh, duration: 1 }, "landing-cards")
                    .to(
                        ".landingServersSmallCardContainer2",
                        { y: -117 * vh, duration: 1 },
                        "landing-cards",
                    )
                    .to(".landingServersSmallCard3", { y: -50 * vh, duration: 1 }, "landing-cards")
                    .to(".landingServersSmallCard4", { y: -30 * vh, duration: 1 }, "landing-cards")
                    .add("pte")
                    .to(".landingServersImg", { y: -200 * vh, rotate: 30, duration: 1 }, "pte")
                    .to(".landingServersSmallCard1", { y: -80 * vh, duration: 1 }, "pte")
                    .to(".landingServersSmallCard2", { y: -100 * vh, duration: 1 }, "pte")
                    .to(".landingServersBigCard2", { y: -240 * vh, duration: 1 }, "pte")
                    .to(".landingServersSmallCardContainer2", { y: -217 * vh, duration: 1 }, "pte")
                    .to(".landingServersText", { y: -260 * vh, duration: 1 }, "pte")
                    .to(".pteWordsContainer", { y: -100 * vh, duration: 1 }, "pte")
                    .to(".pteMainDollar1Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteMainDollar2Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteMainDollar3Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteDollar1Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteDollar2Img", { y: 0 * vh, duration: 1 }, "pte")
                    .to(".pteMainContainer", { y: -100 * vh, duration: 1 }, "pte")
                    .add("reviews")
                    .to(".pteMainContainer", { y: -190 * vh, duration: 1 }, "reviews")
                    .to(".pteWordsContainer", { y: -180 * vh, duration: 1 }, "reviews")
                    .to(".pteMainDollar1Img", { y: -10 * vh, duration: 1 }, "reviews")
                    .to(".pteMainDollar2Img", { y: 10 * vh, duration: 1 }, "reviews")
                    .to(".pteMainDollar3Img", { y: -5 * vh, duration: 1 }, "reviews")
                    .to(".pteWords", { y: -20 * vh, duration: 1 }, "reviews")
                    .to(".pteLogIn", { y: -25 * vh, duration: 1 }, "reviews")
                    .to(".landingReviewsContainer", { y: 11 * vh, duration: 1 }, "reviews")
                    .add("reviews-second")
                    .to(
                        ".landingReviewsContainer",
                        { y: -77.5 * vh, duration: 1 },
                        "reviews-second",
                    )
                    .add("main-down")
                    .to(
                        ".landingServersBackImg1",
                        { x: -100 * vw, autoAlpha: 0, duration: 1 },
                        "main-down",
                    )
                    .to(
                        ".landingServersBackImg2",
                        { x: 100 * vw, autoAlpha: 0, duration: 1 },
                        "main-down",
                    )
                    .to(".landingReviewsContainer", { y: -170 * vh, duration: 1 }, "main-down")
                    .to(".mainDownBackground", { autoAlpha: 1, duration: 1 }, "main-down")
                    .to(
                        ".mainDownBackLogoImg",
                        { autoAlpha: 0.4, y: -130 * vh, duration: 1 },
                        "main-down",
                    )
                    .to(".mainDownBack", { y: -10 * vh, duration: 1 }, "main-down")
                    .to(".mainDownBackDoor", { y: -59 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .to(".mainDownBackMan", { y: -50 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .to(".mainDownContent", { y: -20 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .to(".mainDownBackSmoke1", { y: -30 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .to(".mainDownBackSmoke2", { y: -20 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .to(".mainDownBackSmoke3", { y: -20 * vh, x: 0 * vw, duration: 1 }, "main-down")
                    .add("footer")
                    .to(".mainDownBackSmoke1", { y: -80 * vh, duration: 1 }, "footer")
                    .to(".mainDownBackSmoke2", { y: -50 * vh, duration: 1 }, "footer")
                    .to(".mainDownBackSmoke3", { y: -55 * vh, duration: 1 }, "footer")
                    .to(".mainDownBackLogoImg", { y: -170 * vh, duration: 1 }, "footer")
                    .to(".mainDownBackDoor", { y: -103 * vh, x: 0 * vw, duration: 1 }, "footer")
                    .to(".mainDownBackMan", { y: -93 * vh, x: 0 * vw, duration: 1 }, "footer")
                    .to(".mainDownContent", { y: -66 * vh, x: 0 * vw, duration: 1 }, "footer")
                    .to(".footerContainer", { y: 0 * vh, x: 0 * vw, duration: 1 }, "footer");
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

    // Intro-анимации
    useEffect(() => {
        if (!isLoaded) return;

        introDoneRef.current = false;
        applyScrollLock();

        const scope = document.body;

        introCtxRef.current?.revert();
        introCtxRef.current = gsap.context(() => {
            introTimelineRef.current?.kill();
            const tl = gsap.timeline({
                delay: 0.3,
                defaults: { duration: 2.5, force3D: true, ease: "power2.inOut" },
            });
            introTimelineRef.current = tl;

            lenisRef.current?.stop();
            lenisRef.current?.scrollTo(0, { immediate: true });

            tl.eventCallback("onComplete", () => {
                introDoneRef.current = true;
                applyScrollLock();
            });

            // const add = (target: string, from: gsap.TweenVars, to: gsap.TweenVars) => {
            //     tl.fromTo(target, from, to, 0);
            // };

            // add(".mainBack-tower", { y: "130vh" }, { y: "0vh" });
            // add(".mainBack-bird-1", { y: "100vh" }, { y: "0vh" });
            // add(".mainBack-bird-2", { y: "100vh" }, { y: "0vh" });
            // add(".mainBack-bird-3", { y: "100vh" }, { y: "0vh" });
            // add(".mainBack-rocket-1", { y: "-100vh", x: "100vw" }, { y: "0vh", x: "0vw" });
            // add(".mainBack-rocket-2", { y: "-140vh", x: "100vw" }, { y: "0vh", x: "0vw" });
            // add(".mainBack-rocket-3", { y: "-120vh", x: "100vw" }, { y: "0vh", x: "0vw" });
            // add(".mainBack-tower", { y: "130vh" }, { y: "0vh" });
            // add(".mainContent", { y: "100vh" }, { y: "0vh" });
            // add(".mainBack-smoke-2", { y: "-100vh" }, { y: "0vh" });
            // add(".mainBack-smoke-1", { y: "160vh" }, { y: "0vh" });
            // add(".mainBack-fire", { y: "-110vh" }, { y: "0vh" });
        }, scope);

        return () => {
            introCtxRef.current?.revert();
            introTimelineRef.current?.kill();
            introDoneRef.current = true;
            applyScrollLock();
        };
    }, [isLoaded, applyScrollLock]);

    useEffect(() => {
        const lenis = new Lenis({ smoothWheel: true });
        lenisRef.current = lenis;

        lenis.scrollTo(0, { immediate: true });
        lenis.stop();
        document.documentElement.classList.add("no-scroll");

        const t = setTimeout(() => {
            firstSecondOverRef.current = true;
            applyScrollLock();
        }, 1000);

        const onScroll = () => ScrollTrigger.update();
        lenis.on("scroll", onScroll);

        const raf = (time: number) => {
            lenis.raf(time);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);

        return () => {
            clearTimeout(t);
            lenis.off("scroll", onScroll);
            lenis.destroy();
            lenisRef.current = null;
            document.documentElement.classList.remove("no-scroll");
        };
    }, [applyScrollLock]);

    return (
        <>
            <Preloader />
            <div className="animation-block">
                <Main />
                <LandingServers />
                <PlayToEarn />
                <LandingReviews />
                <MainDown />
                <Footer />
                <div className="gsapSpace"></div>
            </div>
        </>
    );
}
