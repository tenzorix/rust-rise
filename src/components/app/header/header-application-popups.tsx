import { useCallback, useEffect, useRef, useState } from "react";

import type { HeaderApplicationPopupsProps } from "./../types";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import {
    JOB_APPLICATION_POSITIONS,
    STAFF_BIRTHDAY_DAYS,
    STAFF_BIRTHDAY_MONTHS,
    STAFF_BIRTHDAY_YEARS,
    STAFF_SERVER_OPTIONS,
} from "@/constants/applications";

import ArrowDownIcon from "~/arrowDown";
import CloseIcon from "~/close";
import SearchClearIcon from "~/searchClear";
import TerminateIcon from "~/terminate";

function JobApplicationPopup({ popupOpen, onClose }: { popupOpen: boolean; onClose: () => void }) {
    const fields = [
        { label: "Steam Account", placeholder: "(Link)" },
        { label: "Discord Name/ID", placeholder: "Discord Name/ID" },
        { label: "Job position", placeholder: "" },
        { label: "Experience/Portfolio", placeholder: "Write here" },
        { label: "Availability (schedules)", placeholder: "Write here" },
    ];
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
                {fields.map((field, index) => (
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
                                                    onClick={(event) => {
                                                        event.stopPropagation();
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

function StaffApplicationPopup({
    popupOpen,
    onClose,
}: {
    popupOpen: boolean;
    onClose: () => void;
}) {
    const fields = [
        { label: "What's your Steam Account?", placeholder: "(Link)" },
        { label: "Do you have any alt accounts? If so link them bellow", placeholder: "(Link)" },
        { label: "What's your Discord Name/ID", placeholder: "Discord Name/ID" },
        { label: "What's your Age?", placeholder: "" },
        { label: "What's your Email?", placeholder: "Write here" },
        { label: "Where are you from? (Country and Time Zone)", placeholder: "Write here" },
        { label: "What can you bring to the team at RUSTRISE.GG?", placeholder: "Write here" },
        { label: "What server would you like to be staff on?", placeholder: "" },
        {
            label: "Do you currently have a position at another rust server/ organization? If yes, please state them below with your role title.",
            placeholder: "Write here",
        },
        {
            label: "Do you have previous experience with moderating or administrating? If yes, explain...",
            placeholder: "Write here",
        },
        { label: "Why do you want to join the team at RUSTRISE.GG?", placeholder: "Write here" },
    ];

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

    const renderField = (field: (typeof fields)[number], index: number) => {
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

                {fields.map((field, index) => renderField(field, index))}

                <button className="applicationPopupBtn" onClick={handleSubmit}>
                    <span>Join</span>
                </button>
            </div>
        </div>
    );
}

function Confirm({
    text,
    popupOpen,
    onClose,
}: {
    text: string;
    popupOpen: boolean;
    onClose: () => void;
}) {
    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div
                className="confirmPopup"
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
            >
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

export function ApplicationPopups({
    jobApplicationOpen,
    onCloseJobApplication,
    staffApplicationOpen,
    onCloseStaffApplication,
    confirmOpen,
    confirmText,
    onCloseConfirm,
}: HeaderApplicationPopupsProps) {
    return (
        <>
            <JobApplicationPopup popupOpen={jobApplicationOpen} onClose={onCloseJobApplication} />
            <StaffApplicationPopup
                popupOpen={staffApplicationOpen}
                onClose={onCloseStaffApplication}
            />
            <Confirm text={confirmText} popupOpen={confirmOpen} onClose={onCloseConfirm} />
        </>
    );
}
