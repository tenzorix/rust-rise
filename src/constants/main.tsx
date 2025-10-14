import type { MainConstants, MainTradeItems } from "../components/app/types";

import DiscordIcon from "~/discord";
import GiShopIcon from "~/giShop";
import SteamIcon from "~/steam";
import TwitterIcon from "~/twitter";

const MAIN_TRADE_ITEMS: MainTradeItems = {
    my: [
        { id: "1", imageSrc: "/assets/img/items/item-1.png", price: 23.45, name: "Jacket" },
        {
            id: "7",
            imageSrc: "/assets/img/items/item-3.png",
            price: 23.45,
            name: "Backpack",
            color: "#7EC9FF",
        },
    ],
    rise: [
        { id: "16", imageSrc: "/assets/img/items/item-1.png", price: 45.99, name: "Sneakers" },
        {
            id: "18",
            imageSrc: "/assets/img/items/item-3.png",
            price: 99.99,
            name: "Sunglasses",
            color: "#7EC9FF",
        },
    ],
} as const;

export const MAIN_CONSTANTS: MainConstants = {
    links: [
        {
            href: "/store",
            icon: <GiShopIcon color="#fff" />,
            className: "mainLinksBtn",
            label: "Store",
        },
        {
            href: "https://discord.com/",
            icon: <DiscordIcon className="baseIconSize" />,
            className: "mainLink",
            target: "_blank",
        },
        {
            href: "https://x.com/",
            icon: <TwitterIcon />,
            className: "mainLink",
            target: "_blank",
        },
        {
            href: "https://store.steampowered.com",
            icon: <SteamIcon className="baseIconSize" />,
            className: "mainLink",
            target: "_blank",
        },
    ],
    backgroundBirds: [
        {
            src: "/assets/img/main-background/bird-1.png",
            width: 212,
            height: 108,
            className: "mainBack-bird-1",
            alt: "bird",
        },
        {
            src: "/assets/img/main-background/bird-2.png",
            width: 401,
            height: 414,
            className: "mainBack-bird-2",
            alt: "bird",
        },
        {
            src: "/assets/img/main-background/bird-3.png",
            width: 254,
            height: 212,
            className: "mainBack-bird-3",
            alt: "bird",
        },
    ],
    backgroundEffects: [
        {
            src: "/assets/img/main-background/smoke-1.png",
            width: 2910,
            height: 1471,
            alt: "smoke",
            className: "mainBack-smoke-1",
        },
        {
            src: "/assets/img/main-background/smoke-2.png",
            width: 2523,
            height: 924,
            alt: "smoke",
            className: "mainBack-smoke-2",
        },
        {
            src: "/assets/img/main-background/fire.png",
            width: 1920,
            height: 432,
            alt: "fire",
            className: "mainBack-fire",
        },
    ],
    backgroundRockets: [
        {
            src: "/assets/img/main-background/rocket-1.png",
            width: 1276,
            height: 874,
            alt: "rocket",
            className: "mainBack-rocket-1",
        },
        {
            src: "/assets/img/main-background/rocket-2.png",
            width: 1421,
            height: 1421,
            alt: "rocket",
            className: "mainBack-rocket-2",
        },
        {
            src: "/assets/img/main-background/rocket-3.png",
            width: 256,
            height: 256,
            alt: "rocket",
            className: "mainBack-rocket-3",
        },
    ],
    cardImages: [
        {
            key: "card-1",
            wrapperClassName: "mainCard mainCard-1",
            src: "/assets/img/main-background/rust-info-1.svg",
            width: 1000,
            height: 1000,
            alt: "advantage",
            imageClassName: "mainCardImg",
        },
        {
            key: "card-2",
            wrapperClassName: "mainCard mainCard-2",
            src: "/assets/img/main-background/rust-info-2.svg",
            width: 1000,
            height: 1000,
            alt: "advantage",
            imageClassName: "mainCardImg",
        },
        {
            key: "card-3",
            wrapperClassName: "mainCard mainCard-3",
            src: "/assets/img/main-background/rust-info-3.svg",
            width: 1000,
            height: 1000,
            alt: "advantage",
            imageClassName: "mainCardImg",
        },
        {
            key: "card-4",
            wrapperClassName: "mainCard mainCard-4",
            src: "/assets/img/main-background/rust-info-4.svg",
            width: 1000,
            height: 1000,
            alt: "advantage",
            imageClassName: "mainCardImg",
        },
        {
            key: "card-credit",
            wrapperClassName: "mainCardCredit",
            src: "/assets/img/main-background/rust-info-credit.svg",
            width: 1000,
            height: 1000,
            alt: "advantage",
            imageClassName: "mainCardImg",
        },
    ],
    tradeChoices: [
        {
            key: "my",
            title: "YOU OFFER",
            className: "tradeChoice tradeChoiceActiveMy mainCardTradeChoice",
        },
        {
            key: "rise",
            title: "YOU GET",
            className: "tradeChoice tradeChoiceRise tradeChoiceActiveRise mainCardTradeChoice",
        },
    ],
    tradeItems: MAIN_TRADE_ITEMS,
};
