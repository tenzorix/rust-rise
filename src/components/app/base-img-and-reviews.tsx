"use client";

import { useRef, useState } from "react";

import Image from "next/image";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import SendIcon from "~/send";
import SliderArrowIcon from "~/slider-arrow";
import StarIcon from "~/star";

import "swiper/css";

export default function BaseImgAndReviews() {
    const images = new Array(20).fill("/assets/img/base.png");

    const [isFocused, setIsFocused] = useState(false);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);

    const nextElRef = useRef<HTMLButtonElement | null>(null);
    const prevElRef = useRef<HTMLButtonElement | null>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    return (
        <div className="baseImgAndReviews">
            <div className="baseImgContainer">
                <div className="baseMainImgContainer">
                    <Image
                        src={images[0]}
                        width={1000}
                        height={1000}
                        alt="base"
                        className="baseMainImg"
                    />
                </div>

                <div className="baseSlider">
                    <div className="sliderShadow" />
                    <button className="sliderBtn sliderBtnLeft" ref={prevElRef}>
                        <SliderArrowIcon />
                    </button>
                    <button className="sliderBtn" ref={nextElRef}>
                        <SliderArrowIcon />
                    </button>
                    <Swiper
                        modules={[Navigation, Pagination]}
                        slidesPerView={5}
                        centeredSlides
                        loop
                        spaceBetween={20}
                        watchSlidesProgress
                        slideActiveClass="active-slide"
                        onBeforeInit={(swiper) => {
                            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                            // @ts-ignore
                            swiper.params.navigation.prevEl = prevElRef.current;
                            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                            // @ts-ignore
                            swiper.params.navigation.nextEl = nextElRef.current;
                            swiper.navigation.init();
                            swiper.navigation.update();
                        }}
                    >
                        {images.map((src, index) => (
                            <SwiperSlide key={index}>
                                <div className="slide-container">
                                    <Image
                                        src={src}
                                        width={200}
                                        height={200}
                                        alt={`base-${index}`}
                                        className="slide-image"
                                        priority
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    <div className="sliderShadowRight" />
                </div>
            </div>
            <div className="baseReviewsContainer">
                <div className="baseReviews">
                    <h3 className="baseReviewsHeader">
                        REVIEWS <span className="reviewsCount">(12)</span>
                    </h3>
                    <Review
                        userName="Hanks342"
                        userPhoto="/assets/img/base.png"
                        rating={5}
                        text="Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season"
                    />
                    <Review
                        userName="Hanks342"
                        userPhoto="/assets/img/base.png"
                        rating={5}
                        text="Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season"
                    />
                    <Review
                        userName="Hanks342"
                        userPhoto="/assets/img/base.png"
                        rating={5}
                        text="Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season"
                    />
                    <Review
                        userName="Hanks342"
                        userPhoto="/assets/img/base.png"
                        rating={5}
                        text="Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season"
                    />
                </div>
                <div className="baseReviewsInput">
                    <div
                        className={`resultsSearch reviewInput ${isFocused ? "focused" : ""}`}
                        onClick={() => searchInputRef.current?.focus()}
                    >
                        <input
                            ref={searchInputRef}
                            className="resultsSearchInput"
                            placeholder="0"
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                        />
                        <button
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                if (searchInputRef.current) {
                                    searchInputRef.current.value = "";
                                    searchInputRef.current.blur();
                                    setIsFocused(false);
                                }
                            }}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="8"
                                height="8"
                                viewBox="0 0 8 8"
                                fill="none"
                            >
                                <path
                                    d="M0.4697 0.4698C0.7443 0.1952 1.1791 0.1778 1.4736 0.4181L1.5303 0.4698L7.5303 6.4698L7.582 6.5265C7.8223 6.8211 7.8049 7.2558 7.5303 7.5304C7.2557 7.805 6.8209 7.8225 6.5264 7.5822L6.4697 7.5304L0.4697 1.5304L0.418 1.4738C0.1777 1.1792 0.1951 0.7444 0.4697 0.4698Z
                                                            M6.4697 0.4697C6.7626 0.1768 7.2374 0.1768 7.5303 0.4697C7.8232 0.7626 7.8232 1.2373 7.5303 1.5302L1.5303 7.5302C1.2374 7.8231 0.7626 7.8231 0.4697 7.5302C0.1768 7.2373 0.1768 6.7626 0.4697 6.4697L6.4697 0.4697Z"
                                    className={`resultSearchClear ${isFocused ? "active" : ""}`}
                                />
                            </svg>
                        </button>
                    </div>
                    <div className="baseReviewStars">
                        {Array.from({ length: 5 }, (_, i) => {
                            const starIndex = i + 1;
                            return (
                                <span
                                    key={i}
                                    onMouseEnter={() => setHoverRating(starIndex)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    onClick={() => setRating(starIndex)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <StarIcon filled={starIndex <= (hoverRating || rating)} />
                                </span>
                            );
                        })}
                    </div>
                    <button className="baseReviewsSend">
                        <SendIcon />
                    </button>
                </div>
            </div>
        </div>
    );
}

function StarsRating({ rating }: { rating: number }) {
    return (
        <div className="baseReviewStars">
            {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} filled={i < rating} />
            ))}
        </div>
    );
}
interface ReviewProps {
    userName: string;
    userPhoto: string;
    rating: number;
    text: string;
}

function Review({ userName, userPhoto, rating, text }: ReviewProps) {
    return (
        <div className="baseReview">
            <div className="baseReviewInfo">
                <div className="baseUser">
                    <div className="baseUserPhoto">
                        <Image src={userPhoto} width={32} height={32} alt={userName} />
                    </div>
                    <span>{userName}</span>
                </div>
                <div className="baseReviewStars">
                    <StarsRating rating={rating} />
                </div>
            </div>
            <p className="baseReviewText">{text}</p>
        </div>
    );
}
