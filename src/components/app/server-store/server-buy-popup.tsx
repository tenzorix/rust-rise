"use client";

import { useState } from "react";

import type { ServerStoreItemProps } from "./../types";
import Image from "next/image";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import CheckIcon from "~/check";
import CloseIcon from "~/close";
import ItemBack from "~/itemBack";

type ServerBuyPopupProps = {
    popupOpen: boolean;
    onClose: () => void;
    item: ServerStoreItemProps | null;
};

export default function ServerBuyPopup({ popupOpen, onClose, item }: ServerBuyPopupProps) {
    const [selectedDuration, setSelectedDuration] = useState("lifetime");
    const [selectedBuyFor, setSelectedBuyFor] = useState("myself");

    if (!item) {
        return null;
    }

    const handleBuy = async () => {
        try {
            const isOk = Math.random() > 0.75;
            if (!isOk) {
                throw new Error("Purchase failed");
            }

            handleSuccessToast(`You successfully bought ${item.name}!`);
            onClose();
        } catch (err) {
            handleErrorToast("Failed to complete purchase. Please try again later.");
            console.error(err);
        }
    };

    const renderRadio = (
        groupName: string,
        value: string,
        isChecked: boolean,
        onChange: () => void,
        label: string,
        description?: string,
    ) => (
        <label className="buyPopupSelect">
            <div className={`tradeFilterCheckbox buyPopupCheckbox ${isChecked ? "active" : ""}`}>
                <input
                    type="radio"
                    name={groupName}
                    value={value}
                    checked={isChecked}
                    onChange={onChange}
                    className="tradeFilterCheckboxInput"
                />
                <span className="tradeFilterCheckboxCustom storeFilterCheckboxCustom">
                    <CheckIcon />
                </span>
            </div>
            <div className="buyPopupInfo">
                <span className="buyPopupInfoContainerHeader">{label}</span>
                {description ? <p className="buyPopupInfoContainerText">{description}</p> : null}
            </div>
        </label>
    );

    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="buyPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <div className="storeItem storeRank">
                    <ItemBack color={item.color} className="storeRankBack" />
                    <Image
                        src={item.imageSrc}
                        width={1000}
                        height={1000}
                        className="storeRankImg"
                        alt={item.name}
                    />
                    <div className="inventoryItemInfo">
                        <span className="storeRankName">{item.name}</span>
                        <div className="storeItemPriceContainer">
                            <div className="storeItemPriceIconContainer">
                                <Image
                                    src={"/assets/img/gems/gemBack.png"}
                                    width={200}
                                    height={200}
                                    alt="gem"
                                    className="storeItemPriceIconBack"
                                />
                                <Image
                                    src={"/assets/img/gems/gem-1.png"}
                                    width={200}
                                    height={200}
                                    alt="gem"
                                    className="storeItemPriceIcon"
                                />
                            </div>
                            <span className="storeItemPrice">{item.price}</span>
                        </div>
                    </div>
                </div>
                <div className="buyPopupInfoContainer">
                    <div className="buyPopupInfo">
                        <span className="buyPopupInfoContainerHeader">SERVERS</span>
                        <p className="buyPopupInfoContainerText">
                            This product is usable on the following gamemodes
                        </p>
                    </div>
                    <div className="buyPopupServer">
                        <div className="serverImgWrapper buyPopupServerImgWrapper">
                            <Image
                                src={"/assets/img/server-1.png"}
                                width={1000}
                                height={1000}
                                className="serverImg"
                                alt="serverImg"
                            />
                            <div className="serverImgGradient buyPopupGradient"></div>
                        </div>
                        <span className="buyPopupServerText">Trainings Grounds</span>
                    </div>
                </div>
                <div className="buyPopupInfoContainer">
                    <div className="buyPopupInfo">
                        <span className="buyPopupInfoContainerHeader">DURATION</span>
                        <p className="buyPopupInfoContainerText">
                            Please select for how long you would like to own this product
                        </p>
                    </div>
                    {renderRadio(
                        "duration",
                        "lifetime",
                        selectedDuration === "lifetime",
                        () => setSelectedDuration("lifetime"),
                        "Lifetime",
                        "Will never expire!",
                    )}
                </div>
                <div className="buyPopupInfoContainer">
                    <div className="buyPopupInfo">
                        <span className="buyPopupInfoContainerHeader">BUY FOR</span>
                        <p className="buyPopupInfoContainerText">
                            Please select whether you want to buy the product for your or someone
                            else
                        </p>
                    </div>
                    {renderRadio(
                        "buyFor",
                        "myself",
                        selectedBuyFor === "myself",
                        () => setSelectedBuyFor("myself"),
                        "Myself",
                    )}
                    {renderRadio(
                        "buyFor",
                        "someoneElse",
                        selectedBuyFor === "someoneElse",
                        () => setSelectedBuyFor("someoneElse"),
                        "Someone else",
                    )}
                </div>
                <button className="buyPopupBtn" onClick={handleBuy}>
                    <span>Buy ({item.price} credits)</span>
                </button>
            </div>
        </div>
    );
}
