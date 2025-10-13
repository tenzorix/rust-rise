"use client";

import { useEffect, useRef, useState } from "react";

import type { JobApplicationPopupProps } from "./../types";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import { JOB_APPLICATION_FIELDS, JOB_APPLICATION_POSITIONS } from "@/constants/applications";

import ArrowDownIcon from "~/arrowDown";
import CloseIcon from "~/close";
import SearchClearIcon from "~/searchClear";

export function JobApplicationPopup({ popupOpen, onClose }: JobApplicationPopupProps) {
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedPosition, setSelectedPosition] = useState("Select option");

    useEffect(() => {
        if (!popupOpen) {
            setSelectedPosition("Select option");
        }
    }, [popupOpen]);

    useEffect(() => {
        const input = inputRefs.current[2];
        if (input) {
            input.value = selectedPosition === "Select option" ? "" : selectedPosition;
        }
    }, [selectedPosition]);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    const handleSubmit = async () => {
        try {
            const isOk = Math.random() > 0.75;
            if (!isOk) throw new Error("Server error");

            handleSuccessToast("Job application submitted successfully!");
            inputRefs.current.forEach((input) => {
                if (input) input.value = "";
            });
            setFocusedIndex(null);
            setIsOpen(false);
            onClose();
        } catch {
            handleErrorToast("Failed to submit application. Please try again later.");
        }
    };

    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div
                className="jobApplicationPopup"
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
            >
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>
                <div className="applicationPopupInfo">
                    <span className="applicationPopupInfoHeader">Job Application</span>
                    <span className="jobApplicationPopupInfoText">
                        Including many custom gamemodes such as a variety of FFA&apos;s, Targets,
                        Aimbots, Arenas and Scrims, this server have everything to improve your PvP
                        gameplay. You will also be able to compete for prizes through our
                        leaderboards each season
                    </span>
                </div>
                {JOB_APPLICATION_FIELDS.map((field, index) => (
                    <div key={field.label} className="applicationPopupContent">
                        <span className="applicationPopupContentHeader">{field.label}</span>

                        {index === 2 ? (
                            <>
                                <div className="navWrapper transactionNavWrapper jobApplicationPopupSelect">
                                    <button
                                        className={`scheduleGamemodes jobApplicationPopupSelect ${
                                            isOpen ? "navBtnActive scheduleBtnWrapper" : ""
                                        }`}
                                        onClick={toggleDropdown}
                                    >
                                        <span className="jobApplicationPopupSelectText">
                                            {selectedPosition}
                                        </span>
                                        <div
                                            style={{
                                                transform: isOpen
                                                    ? "rotate(180deg)"
                                                    : "rotate(0deg)",
                                            }}
                                            className="baseIconSize"
                                        >
                                            <ArrowDownIcon />
                                        </div>
                                    </button>

                                    {isOpen && (
                                        <div className="navDropdown scheduleDropdown jobApplicationPopupSelect">
                                            {JOB_APPLICATION_POSITIONS.map((position) => (
                                                <button
                                                    key={position}
                                                    className="navDropdownBtn"
                                                    onClick={() => {
                                                        setSelectedPosition(position);
                                                        setIsOpen(false);
                                                    }}
                                                >
                                                    {position}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <input
                                    ref={(el) => (inputRefs.current[index] = el)}
                                    className="headerInputHide"
                                    value={
                                        selectedPosition === "Select option" ? "" : selectedPosition
                                    }
                                    readOnly
                                />
                            </>
                        ) : (
                            <div
                                className={`resultsSearch reviewInput ${
                                    focusedIndex === index ? "focused focusedTrade" : ""
                                }`}
                                onClick={() => inputRefs.current[index]?.focus()}
                            >
                                <input
                                    ref={(el) => (inputRefs.current[index] = el)}
                                    className="resultsSearchInput"
                                    placeholder={field.placeholder}
                                    onFocus={() => setFocusedIndex(index)}
                                    onBlur={() => setFocusedIndex(null)}
                                />
                                <button
                                    className={`resultSearchClear ${
                                        focusedIndex === index ? "active" : ""
                                    }`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const input = inputRefs.current[index];
                                        if (input) {
                                            input.value = "";
                                            input.blur();
                                            setFocusedIndex(null);
                                        }
                                    }}
                                >
                                    <SearchClearIcon
                                        className={`resultSearchClear ${
                                            focusedIndex === index ? "active" : ""
                                        }`}
                                    />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
                <button className="applicationPopupBtn" onClick={handleSubmit}>
                    <span>Join</span>
                </button>
            </div>
        </div>
    );
}
