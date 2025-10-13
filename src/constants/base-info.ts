import type { BaseInfoMaterial, ReviewItem } from "@/components/app/types";

export const BASE_INFO_REVIEWS: ReviewItem[] = [
    {
        userName: "Hanks342",
        userPhoto: "/assets/img/base.png",
        rating: 5,
        text: "Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season",
    },
    {
        userName: "Magpie",
        userPhoto: "/assets/img/server-1.png",
        rating: 4,
        text: "Great spot to practice building under pressure. The community is friendly and the admin team keeps things fair.",
    },
    {
        userName: "BlueYeti",
        userPhoto: "/assets/img/base.png",
        rating: 5,
        text: "The arenas rotate often so it never gets boring. Leaderboards are a nice touch for tracking progress.",
    },
    {
        userName: "RustyWrench",
        userPhoto: "/assets/img/server-1.png",
        rating: 5,
        text: "Loads quickly and runs smoothly even during peak hours. Definitely recommend for anyone wanting to warm up before wipes.",
    },
];

export const BASE_INFO_IMAGES: string[] = [
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
    "/assets/img/server-1.png",
    "/assets/img/base.png",
];

export const BASE_INFO_BUTTONS = ["Upkeep", "Construction", "Deployables"];

export const BASE_INFO_MATERIALS_LEFT: BaseInfoMaterial[] = [
    { name: "Wood", imgSrc: "/assets/img/materials/wood.png", quantity: "7.6K" },
    { name: "Stones", imgSrc: "/assets/img/materials/stones.png", quantity: "60K" },
    { name: "Metal Fragments", imgSrc: "/assets/img/materials/metal.png", quantity: "8.9K" },
    {
        name: "Low Grade Fuel",
        imgSrc: "/assets/img/materials/low-grade-fuel.png",
        quantity: "150",
    },
    { name: "Sewing Kit", imgSrc: "/assets/img/materials/sewing-kit.png", quantity: "2.8K" },
    { name: "Metal Blade", imgSrc: "/assets/img/materials/metal-blade.png", quantity: "0" },
];

export const BASE_INFO_MATERIALS_RIGHT: BaseInfoMaterial[] = [
    { name: "Scrap", imgSrc: "/assets/img/materials/scrap.png", quantity: "6.3K" },
    { name: "Cloth", imgSrc: "/assets/img/materials/cloth.png", quantity: "421" },
    {
        name: "High Quality Metal",
        imgSrc: "/assets/img/materials/high-metal.png",
        quantity: "9.1K",
    },
    { name: "Gears", imgSrc: "/assets/img/materials/gears.png", quantity: "654" },
    { name: "Wooden Ladder", imgSrc: "/assets/img/materials/wooden-ladder.png", quantity: "3.9K" },
    { name: "Tarp", imgSrc: "/assets/img/materials/tarp.png", quantity: "1.2K" },
];
