import type { TradeItemProps } from "@/components/app/types";

export const TRADE_CATEGORIES = ["Weapon", "Misc", "Clothing", "Armor", "Resource"] as const;
export const TRADE_TYPES = ["Weapon", "Misc", "Clothing", "Armor", "Resource"] as const;
export const TRADE_SORT_OPTIONS = ["Price: max", "Price: min"] as const;
export const TRADE_MOBILE_TABS = ["Your inventory", "Rise inventory"] as const;

export type TradeMobileTab = (typeof TRADE_MOBILE_TABS)[number];

export const TRADE_INVENTORY_MY: TradeItemProps[] = [
    { id: "1", imageSrc: "/assets/img/items/item-1.png", price: 23.45, name: "Jacket" },
    {
        id: "2",
        imageSrc: "/assets/img/items/item-2.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    { id: "3", imageSrc: "/assets/img/items/item-1.png", price: 3.45, name: "Lovesmith Pants" },
    { id: "4", imageSrc: "/assets/img/items/item-4.png", price: 23.45, name: "Lovesmith Pants" },
    { id: "5", imageSrc: "/assets/img/items/item-6.png", price: 63.45, name: "Lovesmith Pants" },
    { id: "6", imageSrc: "/assets/img/items/item-1.png", price: 83.45, name: "Lovesmith Pants" },
    {
        id: "7",
        imageSrc: "/assets/img/items/item-3.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    {
        id: "8",
        imageSrc: "/assets/img/items/item-5.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    { id: "9", imageSrc: "/assets/img/items/item-7.png", price: 41.11, name: "Backpack" },
    { id: "10", imageSrc: "/assets/img/items/item-3.png", price: 23.04, name: "Lovesmith Pants" },
    {
        id: "11",
        imageSrc: "/assets/img/items/item-1.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#7EC9FF",
    },
    {
        id: "12",
        imageSrc: "/assets/img/items/item-2.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    { id: "13", imageSrc: "/assets/img/items/item-1.png", price: 33.33, name: "Lovesmith Pants" },
    {
        id: "14",
        imageSrc: "/assets/img/items/item-4.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
    {
        id: "15",
        imageSrc: "/assets/img/items/item-6.png",
        price: 23.45,
        name: "Lovesmith Pants",
        color: "#FF2C5E",
    },
];

export const TRADE_INVENTORY_RISE: TradeItemProps[] = [
    { id: "16", imageSrc: "/assets/img/items/item-1.png", price: 45.99, name: "Sneakers" },
    {
        id: "17",
        imageSrc: "/assets/img/items/item-2.png",
        price: 12.5,
        name: "Beanie",
        color: "#FF2C5E",
    },
    {
        id: "18",
        imageSrc: "/assets/img/items/item-3.png",
        price: 99.99,
        name: "Sunglasses",
        color: "#7EC9FF",
    },
    { id: "19", imageSrc: "/assets/img/items/item-4.png", price: 32.75, name: "Watch" },
    {
        id: "20",
        imageSrc: "/assets/img/items/item-5.png",
        price: 15.3,
        name: "Scarf",
        color: "#7EC9FF",
    },
    {
        id: "21",
        imageSrc: "/assets/img/items/item-6.png",
        price: 55.0,
        name: "Gloves",
        color: "#FF2C5E",
    },
    { id: "22", imageSrc: "/assets/img/items/item-7.png", price: 80.8, name: "Backpack" },
    { id: "23", imageSrc: "/assets/img/items/item-1.png", price: 22.22, name: "T-Shirt" },
    {
        id: "24",
        imageSrc: "/assets/img/items/item-2.png",
        price: 67.45,
        name: "Jeans",
        color: "#FF2C5E",
    },
    {
        id: "25",
        imageSrc: "/assets/img/items/item-3.png",
        price: 49.99,
        name: "Cap",
        color: "#7EC9FF",
    },
    { id: "26", imageSrc: "/assets/img/items/item-4.png", price: 120.0, name: "Jacket" },
    {
        id: "27",
        imageSrc: "/assets/img/items/item-5.png",
        price: 37.5,
        name: "Sneakers",
        color: "#7EC9FF",
    },
    {
        id: "28",
        imageSrc: "/assets/img/items/item-6.png",
        price: 18.9,
        name: "Socks",
        color: "#FF2C5E",
    },
    { id: "29", imageSrc: "/assets/img/items/item-7.png", price: 59.99, name: "Hoodie" },
    { id: "30", imageSrc: "/assets/img/items/item-1.png", price: 25.0, name: "Belt" },
];
