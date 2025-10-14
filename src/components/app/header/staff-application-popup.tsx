"use client";

import { useCallback, useRef, useState } from "react";

import type { StaffApplicationPopupProps } from "./../types";
import Field from "./staff-application-popup-fields";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import { STAFF_APPLICATION_FIELDS } from "@/constants/applications";

import CloseIcon from "~/close";

export function StaffApplicationPopup({ popupOpen, onClose }: StaffApplicationPopupProps) {
    const textareaIndexes = new Set([6, 8, 9, 10]);

    const fieldRefs = useRef<Array<HTMLInputElement | HTMLTextAreaElement | null>>([]);
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

    const onClearField = useCallback((event: React.MouseEvent, idx: number) => {
        event.stopPropagation();
        const ref = fieldRefs.current[idx];
        if (ref) {
            ref.value = "";
            ref.blur();
        }
        setFocusedIndex(null);
    }, []);

    const handleTextareaInput = useCallback((e: React.FormEvent<HTMLTextAreaElement>) => {
        const textarea = e.currentTarget;
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
    }, []);

    const handleSubmit = async () => {
        try {
            const isOk = Math.random() > 0.75;
            if (!isOk) throw new Error("Server error");

            handleSuccessToast("Staff application submitted successfully!");

            fieldRefs.current.forEach((ref) => {
                if (ref) ref.value = "";
            });
            setFocusedIndex(null);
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
                className="staffApplicationPopup"
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
            >
                <button className="confirmPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>

                <div className="applicationPopupInfo">
                    <span className="applicationPopupInfoHeader">Staff Application</span>
                    <span className="jobApplicationPopupInfoText">
                        Including many custom gamemodes such as a variety of FFA&apos;s, Targets,
                        Aimbots, Arenas and Scrims, this server have everything to improve your PvP
                        gameplay. You will also be able to compete for prizes through our
                        leaderboards each season
                    </span>
                </div>

                {STAFF_APPLICATION_FIELDS.map((field, index) => (
                    <Field
                        key={`${field.label}-${index}`}
                        field={field}
                        index={index}
                        textareaIndexes={textareaIndexes}
                        fieldRefs={fieldRefs}
                        focusedIndex={focusedIndex}
                        setFocusedIndex={setFocusedIndex}
                        onClearField={onClearField}
                        onTextareaInput={handleTextareaInput}
                    />
                ))}

                <button className="applicationPopupBtn" onClick={handleSubmit}>
                    <span>Join</span>
                </button>
            </div>
        </div>
    );
}
