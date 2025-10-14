import { useState } from "react";

import Image from "next/image";

import { useResize } from "@/hooks/useResize";

import {
    BASE_INFO_BUTTONS,
    BASE_INFO_MATERIALS_LEFT,
    BASE_INFO_MATERIALS_RIGHT,
} from "@/constants/base-info";

import CopiedIcon from "~/copied";
import CopyIcon from "~/copy";
import FavoriteIcon from "~/favorite";

export default function BaseInfoDetails() {
    const { isMobile } = useResize();
    const [copied, setCopied] = useState(false);
    const [isFavoriteActive, setIsFavoriteActive] = useState(false);
    const [activeBtn, setActiveBtn] = useState(BASE_INFO_BUTTONS[0] ?? "Upkeep");

    const textToCopy = "0000HY";

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };
    return (
        <div className="baseInfoContainer">
            <div className="baseInfo">
                <div className="baseFirstInfo">
                    <div className="baseFirstInfoMini">
                        <h1 className="baseName">Metal Fragments</h1>
                        <span className="baseEntities">(846 entities)</span>
                    </div>
                    {isMobile ? (
                        <div className="baseInteractMobile">
                            <button className="baseCopy" onClick={handleCopy}>
                                <span>{textToCopy}</span>
                                <div className="baseCopyIconContainer">
                                    <div
                                        className="baseCopyIcon"
                                        style={{
                                            opacity: copied ? 0 : 1,
                                        }}
                                    >
                                        <CopyIcon />
                                    </div>

                                    <div
                                        className="baseCopyIcon"
                                        style={{
                                            opacity: copied ? 1 : 0,
                                        }}
                                    >
                                        <CopiedIcon />
                                    </div>
                                </div>
                            </button>
                            <div
                                className="resultsSettingsFavorite resultsSettingsFavoritePage"
                                onClick={() => setIsFavoriteActive((prev) => !prev)}
                            >
                                <FavoriteIcon
                                    className={`favoriteIcon ${isFavoriteActive ? "active" : ""}`}
                                />
                            </div>
                        </div>
                    ) : (
                        <>
                            <button className="baseCopy" onClick={handleCopy}>
                                <span>{textToCopy}</span>

                                <div className="baseCopyIconContainer">
                                    <div
                                        className="baseCopyIcon"
                                        style={{
                                            opacity: copied ? 0 : 1,
                                        }}
                                    >
                                        <CopyIcon />
                                    </div>

                                    <div
                                        className="baseCopyIcon"
                                        style={{
                                            opacity: copied ? 1 : 0,
                                        }}
                                    >
                                        <CopiedIcon />
                                    </div>
                                </div>
                            </button>
                            <div
                                className="resultsSettingsFavorite resultsSettingsFavoritePage"
                                onClick={() => setIsFavoriteActive((prev) => !prev)}
                            >
                                <FavoriteIcon
                                    className={`favoriteIcon ${isFavoriteActive ? "active" : ""}`}
                                />
                            </div>
                        </>
                    )}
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
                    {BASE_INFO_BUTTONS.map((btn) => (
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
                        {BASE_INFO_MATERIALS_LEFT.map((material, index) => (
                            <div key={index} className="filterMaterialContent baseMaterialContent">
                                <div className="baseMaterialContentLeft">
                                    <div className="filterMaterial">
                                        <Image
                                            src={material.imgSrc}
                                            width={32}
                                            height={32}
                                            alt={material.name}
                                            className="filterImg"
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
                        {BASE_INFO_MATERIALS_RIGHT.map((material, index) => (
                            <div key={index} className="filterMaterialContent baseMaterialContent">
                                <div className="baseMaterialContentLeft">
                                    <div className="filterMaterial">
                                        <Image
                                            src={material.imgSrc}
                                            width={32}
                                            height={32}
                                            alt={material.name}
                                            className="filterImg"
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
