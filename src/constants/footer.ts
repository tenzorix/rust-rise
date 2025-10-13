import type { FooterLeaderboardItem, FooterLinkItem } from "@/components/app/types";

import { HEADER_NAVIGATION_CONSTANTS } from "./header";

const RUST_RISE_ITEMS: FooterLinkItem[] = [
    { label: "Trade", href: "/trade" },
    { label: "Base Browser", href: "/base-browser" },
    { label: "Servers", href: "/servers" },
    { label: "Store", href: "/store" },
    { label: "Schedule", href: "/schedule" },
];

const APPLICATION_ITEMS = HEADER_NAVIGATION_CONSTANTS.applicationItems;

const LEADERBOARD_ITEMS: FooterLeaderboardItem[] =
    HEADER_NAVIGATION_CONSTANTS.leaderboardItems;

export const FOOTER_CONSTANTS = {
    rustRiseItems: RUST_RISE_ITEMS,
    applicationItems: APPLICATION_ITEMS,
    leaderboardItems: LEADERBOARD_ITEMS,
};
