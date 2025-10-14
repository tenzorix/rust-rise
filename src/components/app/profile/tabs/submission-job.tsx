import { Skeleton } from "../../skeleton";

import { jobApplicationData } from "@/constants/profile";

export default function renderJobApplications({
    isMobile,
    loading,
}: {
    isMobile: boolean;
    loading: boolean;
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
