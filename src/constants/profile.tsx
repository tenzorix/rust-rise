import type { ProfileNotification } from "@/components/app/types";

import AndroidIcon from "~/android";
import BaseIcon from "~/base";
import LinkIcon from "~/link";
import MacosIcon from "~/macos";
import NotificationIcon from "~/notification";
import PurchasesIcon from "~/purchases";
import SessionsIcon from "~/sessions";
import SubmissionIcon from "~/submission";
import SubscriptionsIcon from "~/subscriptions";
import TransactionIcon from "~/transaction";
import WindowsIcon from "~/windows";

export const unreadMessages: ProfileNotification[] = [
    {
        id: 1,
        title: "Discord Desktop App",
        date: "Today",
        text: "Discord is a place that makes it easy to talk every day and hang out more often! Download the desktop app and stay connected with your friends on your own device, wherever you are.",
        isUnread: true,
    },
    {
        id: 2,
        title: "Stay Connected",
        date: "Yesterday",
        text: "Discord is a place that makes it easy to talk every day and hang out more often! Download the desktop app and stay connected with your friends on your own device, wherever you are.",
        isUnread: true,
    },
    {
        id: 3,
        title: "Hang Out More Often",
        date: "26.01.2025",
        text: "Discord is a place that makes it easy to talk every day and hang out more often! Download the desktop app and stay connected with your friends on your own device, wherever you are.",
        isUnread: true,
    },
];

export const oldMessages: ProfileNotification[] = [
    {
        id: 4,
        title: "Season Update",
        date: "01.01.2025 20:00",
        text: "Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season",
        isUnread: false,
    },
    {
        id: 5,
        title: "Season Update",
        date: "01.01.2025 20:00",
        text: "Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season",
        isUnread: false,
    },
    {
        id: 6,
        title: "Season Update",
        date: "01.01.2025 20:00",
        text: "Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season",
        isUnread: false,
    },
    {
        id: 7,
        title: "Season Update",
        date: "01.11.2025 20:00",
        text: "Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season",
        isUnread: false,
    },
];

export const profileTabs = [
    { id: "trade", label: "Trade link", icon: <LinkIcon /> },
    { id: "notification", label: "Notification", icon: <NotificationIcon /> },
    { id: "transaction", label: "Transaction", icon: <TransactionIcon /> },
    { id: "purchases", label: "Purchases", icon: <PurchasesIcon /> },
    { id: "submission", label: "Application Submissions", icon: <SubmissionIcon /> },
    { id: "subscriptions", label: "Subscriptions", icon: <SubscriptionsIcon /> },
    { id: "sessions", label: "Sessions", icon: <SessionsIcon /> },
    { id: "bases", label: "My bases", icon: <BaseIcon /> },
];

export const transactionData = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    itemPrice: 25,
    price: 35,
    time: "12.11.2025 23:54",
}));

export const purchasesData = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    item: {
        img: "/assets/img/items/item-2.png",
        name: "Lovesmith Pants",
    },
    gamemode: "Trainings Grounds",
    price: 25,
    recipient: {
        img: "/assets/img/base.png",
        name: "Hanks342",
    },
    buyer: {
        img: "/assets/img/base.png",
        name: "Tom365",
    },
    time: "12.11.2025 23:54",
}));

export const jobApplicationData = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    jobPosition: "Support",
    steamAccount: "Hanks342",
    discordName: "Hanks342",
    experience: "https://www.example.com/",
    availability: "5/2",
    status: "Rejected",
    time: "12.11.2025 23:54",
}));

export const staffApplicationData = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    number: 1,
    status: "Rejected",
    time: "12.11.2025 23:54",
}));

export const sessionsData = [
    {
        id: 1,
        device: {
            img: <WindowsIcon />,
            os: "Windows",
            ip: "34.255.222.333",
        },
        browser: "Chrome Browser 120.0.0",
        location: "France, Paris",
        lastActive: "2025-01-22 09:14:01",
        current: true,
    },
    {
        id: 2,
        device: {
            img: <MacosIcon />,
            os: "macOS",
            ip: "77.123.45.67",
        },
        browser: "Safari 17.2",
        location: "USA, New York",
        lastActive: "2025-02-10 15:42:33",
        current: false,
    },
    {
        id: 3,
        device: {
            img: <AndroidIcon />,
            os: "Android",
            ip: "192.168.1.45",
        },
        browser: "Chrome Mobile 119.0",
        location: "Thailand, Bangkok",
        lastActive: "2025-03-05 07:55:12",
        current: false,
    },
];

export const bases = Array.from({ length: 32 }, () => ({
    href: "/base-browser/base",
    imageSrc: "/assets/img/base.png",
    materials: [
        { src: "/assets/img/materials/metal.png", amount: "120K" },
        { src: "/assets/img/materials/high-metal.png", amount: "120K" },
        { src: "/assets/img/materials/stones.png", amount: "120K" },
    ],
    tags: ["Duo", "Solo", "Farm"],
    name: "Metal Fragments",
    userPhoto: "/assets/img/base.png",
    userName: "Hanks342",
    timeAgo: "2 days ago",
    isMy: true,
}));

export const applicationData = [
    {
        question: "What's your Steam Account?",
        answer: "https://www.example.com/",
    },
    {
        question: "Do you have any alt accounts? If so link them bellow",
        answer: "----",
    },
    {
        question: "What's your Discord Name/ID",
        answer: "Hanks342",
    },
    {
        question: "What's your Age?",
        answer: "25 years, 20.10.1999",
    },
    {
        question: "What's your Email?",
        answer: "dakacrigeuvu-8105@yopmail.com",
    },
    {
        question: "Where are you from? (Country and Time Zone)",
        answer: "UTC -4",
    },
    {
        question: "What can you bring to the team at RUSTRISE.GG?",
        answer: "It was a scrape that he hardly noticed. Sure, there was a bit of blood but it was minor compared to most of the other cuts and bruises he acquired on his adventures. There was no way he could know that the rock that produced the cut had alien genetic material on it that was now racing through his bloodstream. He felt perfectly normal and continued his adventure with no knowledge of what was about to happen to him.",
    },
    {
        question: "What server would you like to be staff on?",
        answer: "Trainings Grounds",
    },
    {
        question:
            "Do you currently have a position at another rust server/organisation? If yes, please state them below with your role title.",
        answer: "It was a scrape that he hardly noticed.",
    },
    {
        question:
            "Do you have previous experience with moderating or administrating? If yes, explain...",
        answer: "No",
    },
    {
        question: "Why do you want to join the team at RUSTRISE.GG?",
        answer: "It was a scrape that he hardly noticed. Sure, there was a bit of blood but it was minor compared to most of the other cuts and bruises he acquired on his adventures. There was no way he could know that the rock that produced the cut had alien genetic material on it that was now racing through his bloodstream. He felt perfectly normal and continued his adventure with no knowledge of what was about to happen to him.",
    },
];
