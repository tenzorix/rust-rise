import { useEffect, useRef, useState } from "react";

type UseResizeOptions = {
    breakpoint?: number;
    reloadThreshold?: number;
};

export const useResize = ({ breakpoint = 850, reloadThreshold = 100 }: UseResizeOptions = {}) => {
    const [windowWidth, setWindowWidth] = useState(
        typeof window !== "undefined" ? window.innerWidth : 0,
    );
    const [windowHeight, setWindowHeight] = useState(
        typeof window !== "undefined" ? window.innerHeight : 0,
    );

    const previousWidthRef = useRef(windowWidth);

    useEffect(() => {
        if (typeof window === "undefined") {
            return undefined;
        }

        const handleResize = () => {
            const { innerHeight, innerWidth } = window;
            const previousWidth = previousWidthRef.current;

            setWindowWidth(innerWidth);
            setWindowHeight(innerHeight);

            if (reloadThreshold && previousWidth > 0) {
                const widthDifference = Math.abs(previousWidth - innerWidth);
                if (widthDifference >= reloadThreshold) {
                    window.location.reload();
                }
            }

            previousWidthRef.current = innerWidth;
        };

        handleResize();
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [reloadThreshold]);

    const isMobile = windowWidth <= breakpoint;

    return { windowHeight, windowWidth, isMobile };
};
