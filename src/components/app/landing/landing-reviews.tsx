import type { LandingReviewColumn } from "./../types";
import Image from "next/image";

import StarIcon from "~/star";

const STAR_COUNT = 5;

const REVIEW_COLUMNS: readonly LandingReviewColumn[] = [
    { key: "column1", className: "landingReviewsColumn1", reviewsCount: 3 },
    { key: "column2", className: "landingReviewsColumn2", reviewsCount: 3, includeInteract: true },
    { key: "column3", className: "landingReviewsColumn3", reviewsCount: 3 },
];

export default function LandingReviews() {
    return (
        <div className="landingReviewsContainer">
            {REVIEW_COLUMNS.map(({ key, className, reviewsCount, includeInteract }) => (
                <div key={key} className={className}>
                    {Array.from({ length: reviewsCount }).map((_, index) => (
                        <Review key={`${key}-review-${index}`} />
                    ))}
                    {includeInteract ? <LandingReviewsInteract /> : null}
                </div>
            ))}
        </div>
    );
}

function Review() {
    return (
        <div className="landingReview">
            <Image
                src={"/assets/img/landing-review-back.svg"}
                width={1000}
                height={1000}
                alt="review"
                className="landingReviewBack"
            />
            <div className="landingReviewUp">
                <div className="landingReviewStars">
                    {Array.from({ length: STAR_COUNT }).map((_, index) => (
                        <StarIcon key={index} filled={true} />
                    ))}
                </div>
                <span className="landingReviewName">This ecosystem has been built to reward</span>
            </div>
            <div className="baseReview landingBaseReview">
                <div className="baseReviewInfo">
                    <div className="baseUser">
                        <div className="baseUserPhoto">
                            <Image src={"/assets/img/base.png"} width={32} height={32} alt="user" />
                        </div>
                        <span>Hanks342</span>
                    </div>
                </div>
                <p className="baseReviewText">
                    Including many custom gamemodes such as a variety of FFAs, Targets, Aimbots,
                    Arenas and Scrims, this server have everything to improve your PvP gameplay. You
                    will also be able to compete for prizes through our leaderboards each season
                </p>
                <span className="landingReviewDate">01.04.2025</span>
            </div>
        </div>
    );
}

function LandingReviewsInteract() {
    return (
        <div className="landingReviewsInteract">
            <span className="landingReviewsInteractText">Reviews about us</span>
            <span className="landingReviewsInteractRate">4.9</span>
            <button className="logIn landingReviewsInteractBtn">
                <span className="logInText landingReviewsInteractBtnText">Leave a review</span>
            </button>
        </div>
    );
}
