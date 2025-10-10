import type { MainDownBackgroundImage, MainDownLink } from "@/components/app/types";

import DiscordIcon from "~/discord";
import SteamIcon from "~/steam";
import TwitterIcon from "~/twitter";

export const MAIN_DOWN_BACKGROUND_IMAGE_PROPS = {
    width: 2000,
    height: 2000,
    alt: "background",
} as const;

export const MAIN_DOWN_BACKGROUND_IMAGES = [
    {
        src: "/assets/img/main-down/main-down-smoke-2.svg",
        className: "mainDownBackSmoke2",
    },
    {
        src: "/assets/img/main-down/main-down-smoke-3.svg",
        className: "mainDownBackSmoke3",
    },
    {
        src: "/assets/img/main-down/main-down-door.svg",
        className: "mainDownBackDoor",
    },
    {
        src: "/assets/img/main-down/main-down-man.png",
        className: "mainDownBackMan",
    },
] as const satisfies readonly MainDownBackgroundImage[];

export const MAIN_DOWN_LINKS: readonly MainDownLink[] = [
    {
        href: "/",
        icon: <SteamIcon />,
        className: "mainLinksBtn",
        label: "Log in",
    },
    {
        href: "https://discord.com/",
        icon: <DiscordIcon />,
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
        icon: <SteamIcon />,
        className: "mainLink",
        target: "_blank",
    },
];
