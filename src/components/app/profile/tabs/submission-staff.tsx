import { Skeleton } from "../../skeleton";

import { jobApplicationData, staffApplicationData } from "@/constants/profile";

import SliderArrowIcon from "~/slider-arrow";

export default function renderStaffApplications({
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
