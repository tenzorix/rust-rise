import type { BaseBrowserItem } from "@/components/app/types";

export const BASE_SIMILAR_ITEMS: readonly BaseBrowserItem[] = Array.from(
    { length: 5 },
    (_, index): BaseBrowserItem => ({
        id: `similar-${index}`,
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
    }),
);
