import type { HeaderNavigationConstants } from "@/components/app/types";

import BaseIcon from "~/base";
import CalendarIcon from "~/calendar";
import GiShopIcon from "~/giShop";
import PlanetIcon from "~/planet";
import SwapHorizIcon from "~/swapHoriz";

export const HEADER_NAVIGATION_CONSTANTS: HeaderNavigationConstants = {
    primaryLinks: [
        { href: "/trade", label: "Trade", icon: <SwapHorizIcon className="baseIconSize" /> },
        { href: "/base-browser", label: "Base Browser", icon: <BaseIcon /> },
        { href: "/servers", label: "Servers", icon: <PlanetIcon /> },
        { href: "/store", label: "Store", icon: <GiShopIcon /> },
        { href: "/schedule", label: "Schedule", icon: <CalendarIcon /> },
    ],
    applicationItems: [
        { label: "Job Application", href: "/application/job", key: "job" },
        { label: "Staff Application", href: "/application/staff", key: "staff" },
    ],
    leaderboardItems: [
        { label: "10X Player", tab: "10X+Players" },
        { label: "Bedwars", tab: "Bedwars" },
        { label: "EU Rust Fortress - Players", tab: "EU+RustFortress+-+Players" },
        { label: "FFA AK47", tab: "FFA+AK+47" },
        { label: "FFA Large", tab: "FFA+Large" },
        { label: "FFA Primitive", tab: "FFA+Primitive" },
        { label: "FFA T2", tab: "FFA+T2" },
        { label: "FFA Walls", tab: "FFA+Walls" },
        { label: "GunGame", tab: "GunGame" },
        { label: "Scrims", tab: "Scrims" },
    ],
};
