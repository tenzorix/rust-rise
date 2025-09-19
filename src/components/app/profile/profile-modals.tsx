"use client";

import { applicationData } from "@/constants/profile";

import CloseIcon from "~/close";
import DiscordIcon from "~/discord";
import DiscordGroupIcon from "~/discordGroup";
import DoneIcon from "~/done";
import GroupIcon from "~/group";
import SliderArrowIcon from "~/slider-arrow";
import SteamIcon from "~/steam";
import TerminateIcon from "~/terminate";

type ConfirmProps = {
    text: string;
    popupOpen: boolean;
    onClose: () => void;
};

export function Confirm({ text, popupOpen, onClose }: ConfirmProps) {
    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="confirmPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <p>{text}</p>
                <div className="confirmPopupBtns">
                    <button className="confirmPopupBtn">
                        <TerminateIcon className="confirmPopupBtnIcon" />
                        <span className="confirmPopupBtnText">Cancel</span>
                    </button>
                    <button className="confirmPopupBtn">Terminate</button>
                </div>
            </div>
        </div>
    );
}

type VerifiedPopupProps = {
    popupOpen: boolean;
    onClose: () => void;
};

export function VerifiedPopup({ popupOpen, onClose }: VerifiedPopupProps) {
    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="verifiedPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <p>BECOME VERIFIED</p>
                <div className="verifiedPopupContainer">
                    <div className="subscriptionConditionContainer verifiedConditionContainer">
                        <span className="subscriptionConditionNumber">01</span>
                        <div className="subscriptionCondition subscriptionConditionDone">
                            <SteamIcon className="subscriptionConditionIcon" />
                            <div className="subscriptionConditionContent">
                                <span className="subscriptionConditionContentHeader">
                                    Log in via Steam
                                </span>
                            </div>
                            <DoneIcon />
                        </div>
                    </div>
                    <div className="subscriptionConditionContainer verifiedConditionContainer">
                        <span className="subscriptionConditionNumber">02</span>
                        <div className="subscriptionCondition">
                            <GroupIcon className="subscriptionConditionIcon" />
                            <div className="subscriptionConditionContent">
                                <span className="subscriptionConditionContentHeader">
                                    Join our Steam group
                                </span>
                            </div>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="subscriptionConditionRightIcon"
                            >
                                <SliderArrowIcon className="subscriptionConditionRightIcon" />
                            </a>
                        </div>
                    </div>
                    <div className="subscriptionConditionContainer verifiedConditionContainer">
                        <span className="subscriptionConditionNumber">03</span>
                        <div className="subscriptionCondition">
                            <DiscordIcon className="subscriptionConditionIcon" />
                            <div className="subscriptionConditionContent">
                                <span className="subscriptionConditionContentHeader">
                                    Link your Discord account
                                </span>
                            </div>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="subscriptionConditionRightIcon"
                            >
                                <SliderArrowIcon className="subscriptionConditionRightIcon" />
                            </a>
                        </div>
                    </div>
                    <div className="subscriptionConditionContainer verifiedConditionContainer">
                        <span className="subscriptionConditionNumber">04</span>
                        <div className="subscriptionCondition">
                            <DiscordGroupIcon className="subscriptionConditionIcon" />
                            <div className="subscriptionConditionContent">
                                <span className="subscriptionConditionContentHeader">
                                    Join our Discord server
                                </span>
                            </div>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="subscriptionConditionRightIcon"
                            >
                                <SliderArrowIcon className="subscriptionConditionRightIcon" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

type ApplicationPopupProps = {
    popupOpen: boolean;
    onClose: () => void;
};

export function ApplicationPopup({ popupOpen, onClose }: ApplicationPopupProps) {
    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="applicationPopup" onClick={(e) => e.stopPropagation()}>
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <div className="applicationPopupInfo">
                    <span className="applicationPopupInfoHeader">Application #1</span>
                    <span className="applicationPopupInfoText">Rejected</span>
                </div>
                {applicationData.map((item, index) => (
                    <div key={index} className="applicationPopupContent">
                        <span className="applicationPopupContentHeader">{item.question}</span>
                        <span className="applicationPopupContentText">{item.answer}</span>
                    </div>
                ))}
                <button className="applicationPopupBtn" onClick={onClose}>
                    <span>Close</span>
                </button>
            </div>
        </div>
    );
}

export type ProfileModalsProps = {
    verifiedPopupOpen: boolean;
    onCloseVerified: () => void;
    confirmPopupOpen: boolean;
    confirmText: string;
    onCloseConfirm: () => void;
};

export default function ProfileModals({
    verifiedPopupOpen,
    onCloseVerified,
    confirmPopupOpen,
    confirmText,
    onCloseConfirm,
}: ProfileModalsProps) {
    return (
        <>
            <VerifiedPopup popupOpen={verifiedPopupOpen} onClose={onCloseVerified} />
            <Confirm text={confirmText} popupOpen={confirmPopupOpen} onClose={onCloseConfirm} />
        </>
    );
}
