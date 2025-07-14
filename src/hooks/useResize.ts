import { useEffect, useState } from "react";

export const useResize = () => {
    const [windowWidth, setWindowWidth] = useState(
        typeof window !== "undefined" ? window.innerWidth : 0,
    );

    const [windowHeight, setWindowHeight] = useState(
        typeof window !== "undefined" ? window.innerHeight : 0,
    );

    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
            setWindowHeight(window.innerHeight);
            if (!windowWidth) return;

            const newWindowWidth = Math.abs(windowWidth - window.innerWidth);
            if (newWindowWidth < 100) return;
            location.reload();
        };

        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [windowWidth]);

    return { windowHeight, windowWidth };
};
