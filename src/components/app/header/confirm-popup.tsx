"use client";

import type { ConfirmPopupProps } from "./../types";

import CloseIcon from "~/close";
import TerminateIcon from "~/terminate";

export function ConfirmPopup({ text, popupOpen, onClose }: ConfirmPopupProps) {
    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="confirmPopup" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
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
