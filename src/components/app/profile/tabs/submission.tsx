"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../../skeleton";
import { ApplicationPopup } from "../profile-modals";

import { jobApplicationData, staffApplicationData } from "@/constants/profile";

import ArrowDownIcon from "~/arrowDown";
import SliderArrowIcon from "~/slider-arrow";

type SubmissionTabProps = {
    isMobile: boolean;
};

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

function renderJobApplications({ isMobile, loading }: { isMobile: boolean; loading: boolean }) {
    if (isMobile) {
        if (loading) {
            return Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="transactionMobileSkeleton" />
            ));
        }

        return jobApplicationData.map((application) => (
            <div className="purchaseContainerMobile submissionContainerMobile" key={application.id}>
                <div className="purchaseMobileItemInfoContainer">
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Job position</span>
                        <span className="purchaseMobileItemInfoText">
                            {application.jobPosition}
                        </span>
                    </div>
                </div>
                <div className="purchaseMobileItemInfoContainer">
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Steam Account</span>
                        <span className="purchaseMobileItemInfoText">
                            {application.steamAccount}
                        </span>
                    </div>
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Discord Name/ID</span>
                        <span className="purchaseMobileItemInfoText">
                            {application.discordName}
                        </span>
                    </div>
                </div>
                <div className="purchaseMobileItemInfoContainer">
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Experience/Portfolio</span>
                        <span className="purchaseMobileItemInfoText purchaseMobileItemInfoTextSlice">
                            {application.experience}
                        </span>
                    </div>
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Availability</span>
                        <span className="purchaseMobileItemInfoText">
                            {application.availability}
                        </span>
                    </div>
                </div>
                <div className="purchaseMobileItemInfoContainer">
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Status</span>
                        <span className="purchaseMobileItemInfoText submissionStatusRejected">
                            {application.status}
                        </span>
                    </div>
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Time</span>
                        <span className="purchaseMobileItemInfoText">{application.time}</span>
                    </div>
                </div>
            </div>
        ));
    }

    return (
        <div className="leaderboardResults">
            <div className="leaderboardResultsStatsContainer">
                <div className="leaderboardResultsNum">#</div>
                <div className="leaderboardResultsStatsNames">
                    <div className="leaderboardResultsStat">JOB POSITION</div>
                    <div className="leaderboardResultsStat">STEAM ACCOUNT</div>
                    <div className="leaderboardResultsStat">DISCORD NAME/ID</div>
                    <div className="leaderboardResultsStat">EXPERIENCE</div>
                    <div className="leaderboardResultsStat">AVAILABILITY</div>
                    <div className="leaderboardResultsStat">STATUS</div>
                    <div className="leaderboardResultsStat">TIME</div>
                </div>
            </div>

            {loading
                ? Array.from({ length: 12 }).map((_, i) => (
                      <Skeleton key={i} className="transactionSkeleton" />
                  ))
                : jobApplicationData.map((application) => (
                      <div className="leaderboardResultsStatsContainer" key={application.id}>
                          <div className="leaderboardResultsNum">{application.id}</div>
                          <div className="leaderboardResultsStats">
                              <div className="transactionItemContainer">
                                  {application.jobPosition}
                              </div>
                              <div className="transactionItemContainer transactionItemContainer2">
                                  {application.steamAccount}
                              </div>
                              <div className="transactionItemContainer transactionItemContainer2">
                                  {application.discordName}
                              </div>
                              <div className="transactionItemContainer transactionItemContainer2 transactionItemContainerSlice">
                                  {application.experience}
                              </div>
                              <div className="transactionItemContainer transactionItemContainer2">
                                  {application.availability}
                              </div>
                              <div className="transactionItemContainer transactionItemContainer2 submissionStatusRejected">
                                  {application.status}
                              </div>
                              <div className="transactionItemContainer transactionItemContainer2">
                                  {application.time}
                              </div>
                          </div>
                      </div>
                  ))}
        </div>
    );
}

function renderStaffApplications({
    isMobile,
    loading,
    onOpenDetails,
}: {
    isMobile: boolean;
    loading: boolean;
    onOpenDetails: () => void;
}) {
    if (isMobile) {
        if (loading) {
            return Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="transactionMobileSkeleton" />
            ));
        }

        return jobApplicationData.map((application) => (
            <div className="purchaseContainerMobile submissionContainerMobile" key={application.id}>
                <div className="purchaseMobileItemInfoContainer">
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Job position</span>
                        <span className="purchaseMobileItemInfoText">
                            {application.jobPosition}
                        </span>
                    </div>
                </div>
                <div className="purchaseMobileItemInfoContainer">
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Status</span>
                        <span className="purchaseMobileItemInfoText submissionStatusRejected">
                            {application.status}
                        </span>
                    </div>
                    <div className="purchaseMobileItemInfo">
                        <span className="purchaseMobileItemInfoHeader">Time</span>
                        <span className="purchaseMobileItemInfoText">{application.time}</span>
                    </div>
                </div>
                <button className="submissionLink submissionLinkMobile" onClick={onOpenDetails}>
                    <SliderArrowIcon className="baseIconSize" />
                </button>
            </div>
        ));
    }

    return (
        <div className="leaderboardResults">
            <div className="leaderboardResultsStatsContainer">
                <div className="leaderboardResultsNum">#</div>
                <div className="leaderboardResultsStatsNames">
                    <div className="leaderboardResultsStat">APPLICATION</div>
                    <div className="leaderboardResultsStat">STATUS</div>
                    <div className="leaderboardResultsStat">TIME</div>
                    <button className="submissionLink submissionLinkHide" onClick={onOpenDetails}>
                        <SliderArrowIcon className="baseIconSize" />
                    </button>
                </div>
            </div>

            {loading
                ? Array.from({ length: 12 }).map((_, i) => (
                      <Skeleton key={i} className="transactionSkeleton" />
                  ))
                : staffApplicationData.map((application) => (
                      <div className="leaderboardResultsStatsContainer" key={application.id}>
                          <div className="leaderboardResultsNum">{application.id}</div>
                          <div className="leaderboardResultsStats">
                              <div className="transactionItemContainer">
                                  Application #{application.number}
                              </div>
                              <div className="transactionItemContainer transactionItemContainer2 submissionStatusRejected">
                                  {application.status}
                              </div>
                              <div className="transactionItemContainer transactionItemContainer2">
                                  {application.time}
                              </div>
                              <button className="submissionLink" onClick={onOpenDetails}>
                                  <SliderArrowIcon className="baseIconSize" />
                              </button>
                          </div>
                      </div>
                  ))}
        </div>
    );
}

// TODO: очень большой компонент
