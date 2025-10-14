"use client";

import { useEffect, useState } from "react";

import { SubmissionTabProps } from "../../types";
import { ApplicationPopup } from "../profile-modals";
import renderJobApplications from "./submission-job";
import renderStaffApplications from "./submission-staff";

import ArrowDownIcon from "~/arrowDown";

const BUTTONS = ["Job Application", "Staff Application"] as const;

export function SubmissionTab({ isMobile }: SubmissionTabProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeBtn, setActiveBtn] = useState<(typeof BUTTONS)[number]>("Job Application");
    const [applicationPopupOpen, setApplicationPopupOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <div className="transactionContainer submissionContainer">
            <div className="transactionInfo transactionInfo2">
                <h2 className="profileHeader profileHeaderTransaction">APPLICATION SUBMISSIONS</h2>
                <div className="navWrapper transactionNavWrapper">
                    <button
                        className={`scheduleGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                        onClick={toggleDropdown}
                    >
                        <span>Month</span>
                        <div
                            style={{
                                transition: "0.3s",
                                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transformOrigin: "50% 50%",
                            }}
                            className="baseIconSize"
                        >
                            <ArrowDownIcon />
                        </div>
                    </button>

                    {isOpen && (
                        <div className="navDropdown scheduleDropdown">
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 1
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 2
                            </button>
                            <button className="navDropdownBtn" onClick={toggleDropdown}>
                                Month 3
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className="submissionBtns">
                <div className="resultsSettingsType">
                    {BUTTONS.map((btn) => (
                        <button
                            key={btn}
                            className={`resultsSettingsTypeBtn submissionBtnMobile ${activeBtn === btn ? "active" : ""}`}
                            onClick={() => setActiveBtn(btn)}
                        >
                            {btn}
                        </button>
                    ))}
                </div>
            </div>
            {activeBtn === "Job Application"
                ? renderJobApplications({ isMobile, loading })
                : renderStaffApplications({
                      isMobile,
                      loading,
                      onOpenDetails: () => setApplicationPopupOpen(true),
                  })}

            <ApplicationPopup
                popupOpen={applicationPopupOpen}
                onClose={() => setApplicationPopupOpen(false)}
            />
        </div>
    );
}
