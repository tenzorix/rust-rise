"use client";

import { useState } from "react";

import Image from "next/image";

import CopyIcon from "~/copy";
import FavoriteIcon from "~/favorite";

export default function BaseInfo() {
    const [activeBtn, setActiveBtn] = useState<string | null>("Upkeep");
    const [isFavoriteActive, setIsFavoriteActive] = useState(false);
    const buttons = ["Upkeep", "Construction", "Deployables"];

    return (
        <div className="baseInfoContainer">
            <div className="baseInfo">
                <div className="baseFirstInfo">
                    <div className="baseFirstInfoMini">
                        <h1 className="baseName">Metal Fragments</h1>
                        <span className="baseEntities">(846 entities)</span>
                    </div>
                    <div className="baseCopy">
                        <span>0000HY</span>
                        <CopyIcon />
                    </div>
                    <div
                        className="resultsSettingsFavorite resultsSettingsFavoritePage"
                        onClick={() => setIsFavoriteActive((prev) => !prev)}
                    >
                        <FavoriteIcon
                            className={`favoriteIcon ${isFavoriteActive ? "active" : ""}`}
                        />
                    </div>
                </div>
                <div className="baseSecondInfo">
                    <div className="baseUser">
                        <div className="baseUserPhoto">
                            <Image src={"/assets/img/base.png"} width={32} height={32} alt="user" />
                        </div>
                        <span>Hanks342</span>
                    </div>
                    <div className="baseTags">
                        <div className="baseTag">Duo</div>
                        <div className="baseTag">Solo</div>
                        <div className="baseTag">Farm</div>
                    </div>
                </div>
                <p className="baseDes">
                    Including many custom gamemodes such as a variety of FFA&apos;s, Targets,
                    Aimbots, Arenas and Scrims, this server have everything to improve your PvP
                    gameplay. You will also be able to compete for prizes through our leaderboards
                    each season
                </p>
            </div>
            <div className="baseInfoMaterials">
                <div className="baseInfoLine"></div>
                <div className="resultsSettingsType">
                    {buttons.map((btn) => (
                        <button
                            key={btn}
                            className={`resultsSettingsTypeBtn ${activeBtn === btn ? "active" : ""}`}
                            onClick={() => setActiveBtn(btn)}
                        >
                            {btn}
                        </button>
                    ))}
                </div>
                <div className="baseMaterialsContainer">
                    <div className="baseMaterialsContainerMini">
                        {materialsLeft.map((material, index) => (
                            <div key={index} className="filterMaterialContent baseMaterialContent">
                                <div className="baseMaterialContentLeft">
                                    <div className="filterMaterial">
                                        <Image
                                            src={material.imgSrc}
                                            width={32}
                                            height={32}
                                            alt={material.name}
                                        />
                                    </div>
                                    <span className="filterName">{material.name}</span>
                                </div>

                                <span className="filterName baseMaterialQuantity">
                                    {material.quantity}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="baseMaterialsContainerMini">
                        {materialsRight.map((material, index) => (
                            <div key={index} className="filterMaterialContent baseMaterialContent">
                                <div className="baseMaterialContentLeft">
                                    <div className="filterMaterial">
                                        <Image
                                            src={material.imgSrc}
                                            width={32}
                                            height={32}
                                            alt={material.name}
                                        />
                                    </div>
                                    <span className="filterName">{material.name}</span>
                                </div>

                                <span className="filterName baseMaterialQuantity">
                                    {material.quantity}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

const materialsLeft = [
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

const materialsRight = [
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
