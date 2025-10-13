"use client";

import { useCallback, useRef, useState } from "react";

import type { StaffApplicationPopupProps } from "./../types";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import {
    STAFF_APPLICATION_FIELDS,
    STAFF_BIRTHDAY_DAYS,
    STAFF_BIRTHDAY_MONTHS,
    STAFF_BIRTHDAY_YEARS,
    STAFF_SERVER_OPTIONS,
} from "@/constants/applications";

import ArrowDownIcon from "~/arrowDown";
import CloseIcon from "~/close";
import SearchClearIcon from "~/searchClear";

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

    const handleTextareaInput = useCallback((e: React.FormEvent<HTMLTextAreaElement>) => {
        const textarea = e.currentTarget;
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
    }, []);

    const ClearIcon = ({ active }: { active?: boolean }) => (
        <SearchClearIcon className={`resultSearchClear ${active ? "active" : ""}`} />
    );

    const SelectField = ({
        placeholder,
        options,
        idx,
    }: {
        idx: number;
        placeholder: string;
        options: string[];
    }) => {
        const [open, setOpen] = useState(false);
        const [value, setValue] = useState("");

        const toggleDropdown = (event?: React.MouseEvent) => {
            event?.stopPropagation();
            setOpen((state) => !state);
        };

        return (
            <div className="navWrapper transactionNavWrapper jobApplicationPopupSelect">
                <button
                    className={`scheduleGamemodes jobApplicationPopupSelect ${
                        open ? "navBtnActive scheduleBtnWrapper" : ""
                    }`}
                    onClick={toggleDropdown}
                >
                    <span className="jobApplicationPopupSelectText">{value || placeholder}</span>
                    <div
                        style={{
                            transform: open ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                        className="baseIconSize"
                    >
                        <ArrowDownIcon />
                    </div>
                </button>

                {open && (
                    <div className="navDropdown scheduleDropdown jobApplicationPopupSelect staffApplicationPopupSelect">
                        {options.map((opt) => (
                            <button
                                key={opt}
                                className="navDropdownBtn"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    setValue(opt);
                                    const ref = fieldRefs.current[idx];
                                    if (ref) (ref as HTMLInputElement).value = opt;
                                    setOpen(false);
                                }}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                )}
                <input ref={(el) => (fieldRefs.current[idx] = el)} className="headerInputHide" />
            </div>
        );
    };

    const renderField = (field: (typeof STAFF_APPLICATION_FIELDS)[number], index: number) => {
        const isTextarea = textareaIndexes.has(index);

        if (index === 3) {
            return (
                <div className="applicationPopupContent" key={`${field.label}-${index}`}>
                    <span className="applicationPopupContentHeader">{field.label}</span>
                    <div className="staffApplicationPopupContent">
                        <SelectField placeholder="1" options={STAFF_BIRTHDAY_DAYS} idx={index} />
                        <input
                            ref={(el) => (fieldRefs.current[index] = el)}
                            className="headerInputHide"
                        />
                        <SelectField
                            placeholder="January"
                            options={STAFF_BIRTHDAY_MONTHS}
                            idx={index}
                        />
                        <input
                            ref={(el) => (fieldRefs.current[index] = el)}
                            className="headerInputHide"
                        />
                        <SelectField
                            placeholder="1980"
                            options={STAFF_BIRTHDAY_YEARS}
                            idx={index}
                        />
                        <input
                            ref={(el) => (fieldRefs.current[index] = el)}
                            className="headerInputHide"
                        />
                    </div>
                </div>
            );
        }

        if (index === 7) {
            return (
                <div className="applicationPopupContent" key={`${field.label}-${index}`}>
                    <span className="applicationPopupContentHeader">{field.label}</span>
                    <SelectField
                        placeholder="Select option"
                        options={STAFF_SERVER_OPTIONS}
                        idx={index}
                    />
                    <input
                        ref={(el) => (fieldRefs.current[index] = el)}
                        className="headerInputHide"
                    />
                </div>
            );
        }

        return (
            <div className="applicationPopupContent" key={`${field.label}-${index}`}>
                <span className="applicationPopupContentHeader">{field.label}</span>

                {isTextarea ? (
                    <div
                        className={`resultsSearch publishInput2 ${
                            focusedIndex === index ? "focused" : ""
                        }`}
                        onClick={() => fieldRefs.current[index]?.focus()}
                    >
                        <textarea
                            ref={(el) => (fieldRefs.current[index] = el)}
                            className="resultsSearchInput headerPopupTextarea"
                            placeholder={field.placeholder}
                            onFocus={() => setFocusedIndex(index)}
                            onBlur={() => setFocusedIndex(null)}
                            rows={1}
                            onInput={handleTextareaInput}
                        />
                        <button
                            className={`resultSearchClear ${focusedIndex === index ? "active" : ""}`}
                            onClick={(e) => onClearField(e, index)}
                        >
                            <ClearIcon active={focusedIndex === index} />
                        </button>
                    </div>
                ) : (
                    <div
                        className={`resultsSearch reviewInput ${
                            focusedIndex === index ? "focused focusedTrade" : ""
                        }`}
                        onClick={() => fieldRefs.current[index]?.focus()}
                    >
                        <input
                            ref={(el) => (fieldRefs.current[index] = el)}
                            className="resultsSearchInput"
                            placeholder={field.placeholder}
                            onFocus={() => setFocusedIndex(index)}
                            onBlur={() => setFocusedIndex(null)}
                        />
                        <button
                            className={`resultSearchClear ${focusedIndex === index ? "active" : ""}`}
                            onClick={(e) => onClearField(e, index)}
                        >
                            <ClearIcon active={focusedIndex === index} />
                        </button>
                    </div>
                )}
            </div>
        );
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

                {STAFF_APPLICATION_FIELDS.map((field, index) => renderField(field, index))}

                <button className="applicationPopupBtn" onClick={handleSubmit}>
                    <span>Join</span>
                </button>
            </div>
        </div>
    );
}

// TODO: очень большой компонент
