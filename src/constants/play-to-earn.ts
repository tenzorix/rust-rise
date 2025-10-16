import type {
    PlayToEarnImageConfig,
    PlayToEarnResponsiveImageConfig,
} from "../components/app/types";

const BASE_ALT = "pte-main";

export const PLAY_TO_EARN_MAIN_IMAGES: readonly PlayToEarnImageConfig[] = [
    {
        src: "/assets/img/pte/pte-main.png",
        width: 2000,
        height: 2000,
        alt: BASE_ALT,
        className: "pteMainImg",
    },
    {
        src: "/assets/img/pte/pte-dollar-1.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteMainDollar1Img",
    },
    {
        src: "/assets/img/pte/pte-dollar-2.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteMainDollar2Img",
    },
    {
        src: "/assets/img/pte/pte-dollar-3.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteMainDollar3Img",
    },
    {
        src: "/assets/img/pte/pte-credit-1.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteMainCredit1Img",
    },
    {
        src: "/assets/img/pte/pte-credit-2.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteMainCredit2Img",
    },
    {
        src: "/assets/img/pte/pte-credit-3.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteMainCredit3Img",
    },
    {
        src: "/assets/img/pte/pte-credit-4.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteMainCredit4Img",
    },
    {
        src: "/assets/img/pte/pte-credit-5.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteMainCredit5Img",
    },
    {
        src: "/assets/img/pte/pte-credit-6.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteMainCredit6Img",
    },
] as const;

export const PLAY_TO_EARN_WORDS_IMAGE: PlayToEarnResponsiveImageConfig = {
    desktopSrc: "/assets/img/pte/pte-words.png",
    mobileSrc: "/assets/img/pte/pte-words-mobile.png",
    width: 16_000,
    height: 2000,
    alt: BASE_ALT,
    className: "pteWordsImg",
};

export const PLAY_TO_EARN_WORDS_OVERLAY_IMAGES: readonly PlayToEarnImageConfig[] = [
    {
        src: "/assets/img/pte/pte-dollar-1.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteDollar1Img",
    },
    {
        src: "/assets/img/pte/pte-dollar-2.svg",
        width: 500,
        height: 500,
        alt: BASE_ALT,
        className: "pteDollar2Img",
    },
] as const;
