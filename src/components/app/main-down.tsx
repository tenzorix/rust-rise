"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { useResize } from "@/hooks/useResize";

import {
    MAIN_DOWN_BACKGROUND_IMAGES,
    MAIN_DOWN_BACKGROUND_IMAGE_PROPS,
    MAIN_DOWN_LINKS,
} from "@/constants/main-down";

import LogoIcon from "~/logo";

export default function MainDown() {
    const [hasMounted, setHasMounted] = useState(false);
    const { isMobile } = useResize();
    const wordsImageSrc =
        hasMounted && isMobile
            ? "/assets/img/main-down/main-down-smoke-1-mobile.png"
            : "/assets/img/main-down/main-down-smoke-1.svg";

    useEffect(() => {
        setHasMounted(true);
    }, []);

    return (
        <div className="mainDown">
            <div className="mainDownBack">
                <div className="mainDownBackground" />
                <Image src={wordsImageSrc} fill alt="background" className="mainDownBackSmoke1" />
                {MAIN_DOWN_BACKGROUND_IMAGES.map(({ src, className }) => (
                    <Image
                        key={src}
                        src={src}
                        className={className}
                        {...MAIN_DOWN_BACKGROUND_IMAGE_PROPS}
                    />
                ))}
                <LogoIcon color="#0C0808" className="mainDownBackLogoImg" />
                <div className="mainDownContent">
                    <h1 className="mainHeader">
                        Ready to <br /> play. Always
                        <br /> reliable.
                    </h1>

                    <span className="mainText">Your All-in-One Survival Zone</span>

                    <div className="mainLinks">
                        {MAIN_DOWN_LINKS.map(({ href, icon, className, label, target }) => (
                            <Link
                                key={href}
                                href={href}
                                target={target}
                                rel={target === "_blank" ? "noopener noreferrer" : undefined}
                                className={className}
                            >
                                {icon}
                                {label && <span className="mainLinksText">{label}</span>}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
