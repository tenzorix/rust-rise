export const sliderConfigs = [
    {
        id: "metal",
        name: "Metal Fragments",
        imgSrc: "/assets/img/materials/metal.png",
    },
    {
        id: "wood",
        name: "Wood",
        imgSrc: "/assets/img/materials/wood.png",
    },
    {
        id: "stones",
        name: "Stones",
        imgSrc: "/assets/img/materials/stones.png",
    },
    {
        id: "hq",
        name: "High quality metal",
        imgSrc: "/assets/img/materials/high-metal.png",
    },
] as const;

export type SliderConfigId = (typeof sliderConfigs)[number]["id"];
