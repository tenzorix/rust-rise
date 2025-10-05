import Image from "next/image";

import StarIcon from "~/star";

export default function LandingReviews() {
    return (
        <div className="landingReviewsContainer">
            <div className="landingReviewsColumn">
                <Review />
                <Review />
                <Review />
            </div>
            <div className="landingReviewsColumn">
                <div className="landingReviewsInteract">
                    <span className="landingReviewsInteractText">Reviews about us</span>
                    <span className="landingReviewsInteractRate">4.9</span>
                    <button className="logIn landingReviewsInteractBtn">
                        <span className="logInText">Leave a review</span>
                    </button>
                </div>
                <Review />
                <Review />
                <Review />
            </div>
            <div className="landingReviewsColumn landingReviewsColumn2">
                <Review />
                <Review />
                <Review />
            </div>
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
                    <StarIcon filled={true} />
                    <StarIcon filled={true} />
                    <StarIcon filled={true} />
                    <StarIcon filled={true} />
                    <StarIcon filled={true} />
                </div>
                <span className="landingReviewName">This ecosystem has been built to reward</span>
            </div>
            <div className="baseReview">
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
