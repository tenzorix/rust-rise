"use client";

import { useState } from "react";

import {
    STAFF_APPLICATION_FIELDS,
    STAFF_BIRTHDAY_DAYS,
    STAFF_BIRTHDAY_MONTHS,
    STAFF_BIRTHDAY_YEARS,
    STAFF_SERVER_OPTIONS,
} from "@/constants/applications";

import ArrowDownIcon from "~/arrowDown";
import SearchClearIcon from "~/searchClear";

type Field = (typeof STAFF_APPLICATION_FIELDS)[number];

export default function Field({
    field,
    index,
    textareaIndexes,
    fieldRefs,
    focusedIndex,
    setFocusedIndex,
    onClearField,
    onTextareaInput,
}: {
    field: Field;
    index: number;
    textareaIndexes: Set<number>;
    fieldRefs: React.MutableRefObject<Array<HTMLInputElement | HTMLTextAreaElement | null>>;
    focusedIndex: number | null;
    setFocusedIndex: (v: number | null) => void;
    onClearField: (e: React.MouseEvent, idx: number) => void;
    onTextareaInput: (e: React.FormEvent<HTMLTextAreaElement>) => void;
}) {
    const isTextarea = textareaIndexes.has(index);

    const ClearBtn = () => (
        <button
            className={`resultSearchClear ${focusedIndex === index ? "active" : ""}`}
            onClick={(e) => onClearField(e, index)}
        >
            <SearchClearIcon
                className={`resultSearchClear ${focusedIndex === index ? "active" : ""}`}
            />
        </button>
    );

    const Select = ({ placeholder, options }: { placeholder: string; options: string[] }) => {
        const [open, setOpen] = useState(false);
        const [value, setValue] = useState("");
        return (
            <div
                className="navWrapper transactionNavWrapper jobApplicationPopupSelect"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className={`scheduleGamemodes jobApplicationPopupSelect ${open ? "navBtnActive scheduleBtnWrapper" : ""}`}
                    onClick={() => setOpen(!open)}
                >
                    <span className="jobApplicationPopupSelectText">{value || placeholder}</span>
                    <div
                        className="baseIconSize"
                        style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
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
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setValue(opt);
                                    const ref = fieldRefs.current[index];
                                    if (ref) (ref as HTMLInputElement).value = opt;
                                    setOpen(false);
                                }}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                )}
                <input ref={(el) => (fieldRefs.current[index] = el)} className="headerInputHide" />
            </div>
        );
    };

    if (index === 3) {
        return (
            <div className="applicationPopupContent" key={`${field.label}-${index}`}>
                <span className="applicationPopupContentHeader">{field.label}</span>
                <div className="staffApplicationPopupContent">
                    <Select placeholder="1" options={STAFF_BIRTHDAY_DAYS} />
                    <input
                        ref={(el) => (fieldRefs.current[index] = el)}
                        className="headerInputHide"
                    />
                    <Select placeholder="January" options={STAFF_BIRTHDAY_MONTHS} />
                    <input
                        ref={(el) => (fieldRefs.current[index] = el)}
                        className="headerInputHide"
                    />
                    <Select placeholder="1980" options={STAFF_BIRTHDAY_YEARS} />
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
                <Select placeholder="Select option" options={STAFF_SERVER_OPTIONS} />
                <input ref={(el) => (fieldRefs.current[index] = el)} className="headerInputHide" />
            </div>
        );
    }

    return (
        <div className="applicationPopupContent" key={`${field.label}-${index}`}>
            <span className="applicationPopupContentHeader">{field.label}</span>
            {isTextarea ? (
                <div
                    className={`resultsSearch publishInput2 ${focusedIndex === index ? "focused" : ""}`}
                    onClick={() => fieldRefs.current[index]?.focus()}
                >
                    <textarea
                        ref={(el) => (fieldRefs.current[index] = el)}
                        className="resultsSearchInput headerPopupTextarea"
                        placeholder={field.placeholder}
                        onFocus={() => setFocusedIndex(index)}
                        onBlur={() => setFocusedIndex(null)}
                        rows={1}
                        onInput={onTextareaInput}
                    />
                    <ClearBtn />
                </div>
            ) : (
                <div
                    className={`resultsSearch reviewInput ${focusedIndex === index ? "focused focusedTrade" : ""}`}
                    onClick={() => fieldRefs.current[index]?.focus()}
                >
                    <input
                        ref={(el) => (fieldRefs.current[index] = el)}
                        className="resultsSearchInput"
                        placeholder={field.placeholder}
                        onFocus={() => setFocusedIndex(index)}
                        onBlur={() => setFocusedIndex(null)}
                    />
                    <ClearBtn />
                </div>
            )}
        </div>
    );
}
