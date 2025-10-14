"use client";

import {
    PLAY_TO_EARN_MAIN_IMAGES,
    PLAY_TO_EARN_WORDS_IMAGE,
    PLAY_TO_EARN_WORDS_OVERLAY_IMAGES,
} from "./../../../constants/play-to-earn";
import Image from "next/image";

import { useResize } from "@/hooks/useResize";

import SteamIcon from "~/steam";

export default function PlayToEarn() {
    const { isMobile } = useResize();
    const wordsImageSrc = isMobile
        ? PLAY_TO_EARN_WORDS_IMAGE.mobileSrc
        : PLAY_TO_EARN_WORDS_IMAGE.desktopSrc;

    return (
        <div className="pteContainer">
            <div className="pteMainContainer">
                {PLAY_TO_EARN_MAIN_IMAGES.map(({ src, width, height, alt, className }) => (
                    <Image
                        key={className}
                        src={src}
                        width={width}
                        height={height}
                        alt={alt}
                        className={className}
                    />
                ))}
            </div>
            <div className="pteWordsContainer">
                <div className="pteWordsImgContainer">
                    <Image
                        src={wordsImageSrc}
                        width={PLAY_TO_EARN_WORDS_IMAGE.width}
                        height={PLAY_TO_EARN_WORDS_IMAGE.height}
                        alt={PLAY_TO_EARN_WORDS_IMAGE.alt}
                        className={PLAY_TO_EARN_WORDS_IMAGE.className}
                        suppressHydrationWarning
                    />
                    {PLAY_TO_EARN_WORDS_OVERLAY_IMAGES.map(
                        ({ src, width, height, alt, className }) => (
                            <Image
                                key={className}
                                src={src}
                                width={width}
                                height={height}
                                alt={alt}
                                className={className}
                            />
                        ),
                    )}
                </div>
                <p className="pteWords">
                    This ecosystem has been built to reward our player base by competing with each
                    other and be rewarded through Rise Credits that can be spent through our store
                    packages, marketplace and more to come!
                </p>

                <button className="logIn pteLogIn">
                    <SteamIcon className="baseIconSize" />
                    <span className="logInText">Log In</span>
                </button>
            </div>
        </div>
    );
}
