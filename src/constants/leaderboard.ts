import type { LeaderboardPlayer } from "@/components/app/types";

type StatsTemplate = (string | number)[];

export type LeaderboardPrimeOption = {
    id: string;
    src: string;
    name: string;
    price: string;
};

function createPlayers(count: number, statsTemplate: StatsTemplate): LeaderboardPlayer[] {
    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        img: "/assets/img/base.png",
        name: `Hanks${index + 1}`,
        stats: [...statsTemplate],
        isPrime: true,
    }));
}

const tenXStats: StatsTemplate = ["--_--", 176, 178, "NaN", "--_--", 0, 0, "--_--", 60.659];
const bedwarsStats: StatsTemplate = ["--_--", 176, "NaN", "--_--", 0, 0, "--_--", 60.659, 60.659];
const euStats: StatsTemplate = ["--_--", 176, 176, "NaN", 60.659];
const ffaAkStats: StatsTemplate = ["--_--", 176, "NaN", "--_--", 0, 0, "--_--"];
const ffaLargeStats: StatsTemplate = ["--_--", 176, "NaN", "--_--", 0, 0];
const ffaPrimitiveStats: StatsTemplate = ["--_--", 176, 176, "NaN", 0, 0];
const ffaT2Stats: StatsTemplate = ["--_--", 176, 176, "--_--", "NaN", 0, 0];
const ffaWallsStats: StatsTemplate = ["--_--", 176, "NaN", "--_--", 0, 0, "--_--"];
const gunGameStats: StatsTemplate = ["--_--", 176, "NaN", "--_--", 0, 0, "--_--"];
const scrimsStats: StatsTemplate = [
    "--_--",
    176,
    176,
    "NaN",
    "--_--",
    0,
    0,
    "--_--",
    60.659,
    60.659,
    60.659,
];

export const leaderboardPlayersMap: Record<string, LeaderboardPlayer[]> = {
    "10X Players": createPlayers(100, tenXStats),
    Bedwars: createPlayers(200, bedwarsStats),
    "EU RustFortress - Players": createPlayers(150, euStats),
    "FFA AK 47": createPlayers(150, ffaAkStats),
    "FFA Large": createPlayers(150, ffaLargeStats),
    "FFA Primitive": createPlayers(150, ffaPrimitiveStats),
    "FFA T2": createPlayers(150, ffaT2Stats),
    "FFA Walls": createPlayers(20, ffaWallsStats),
    GunGame: createPlayers(50, gunGameStats),
    Scrims: createPlayers(160, scrimsStats),
};

export const leaderboardHeadersMap: Record<string, string[]> = {
    "10X Players": [
        "PLAYER",
        "PRIME",
        "PLAYTIME",
        "KILLS",
        "DEATHS",
        "KDR",
        "MAZEWON",
        "MAZEKILLS",
        "ROAMSWON",
        "ROAMSKILLS",
        "DAMAGE",
    ],
    Bedwars: [
        "PLAYER",
        "PRIME",
        "ELO",
        "TIME PLAYED",
        "WINS",
        "DEFEATS",
        "KILLS",
        "DEATHS",
        "KDR",
        "ASSISTS",
        "DAMAGES",
    ],
    "EU RustFortress - Players": [
        "PLAYER",
        "PRIME",
        "PLAYTIME",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGE",
    ],
    "FFA AK 47": [
        "PLAYER",
        "PRIME",
        "WINS",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    "FFA Large": ["PLAYER", "PRIME", "TIME PLAYED", "KILLS", "DEATHS", "KDR", "DAMAGES", "ASSISTS"],
    "FFA Primitive": [
        "PLAYER",
        "PRIME",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    "FFA T2": [
        "PLAYER",
        "PRIME",
        "WINS",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    "FFA Walls": [
        "PLAYER",
        "PRIME",
        "WINS",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    GunGame: [
        "PLAYER",
        "PRIME",
        "WINS",
        "TIME PLAYED",
        "KILLS",
        "DEATHS",
        "KDR",
        "DAMAGES",
        "ASSISTS",
    ],
    Scrims: [
        "PLAYER",
        "PRIME",
        "ELO",
        "TIME PLAYED",
        "WINS",
        "DEFEATS",
        "KILLS",
        "DEATHS",
        "KDR",
        "ROUND WINS",
        "ROUND DEFEATS",
        "ASSISTS",
        "DAMAGES",
    ],
};

export const leaderboardTabs = Object.keys(leaderboardPlayersMap);

export const leaderboardPrimeOptions: LeaderboardPrimeOption[] = [
    {
        id: "prime-option-1",
        src: "/assets/img/prime-options/option-1.png",
        name: "Lovesmith Pants",
        price: "250€",
    },
    {
        id: "prime-option-2",
        src: "/assets/img/prime-options/option-2.png",
        name: "Lovesmith Pants",
        price: "250€",
    },
    {
        id: "prime-option-3",
        src: "/assets/img/prime-options/option-3.png",
        name: "Lovesmith Pants",
        price: "250€",
    },
    {
        id: "prime-option-4",
        src: "/assets/img/prime-options/option-4.png",
        name: "Lovesmith Pants",
        price: "250€",
    },
    {
        id: "prime-option-5",
        src: "/assets/img/prime-options/option-1.png",
        name: "Lovesmith Pants",
        price: "250€",
    },
];
