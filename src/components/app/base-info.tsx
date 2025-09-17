"use client";

import { useEffect, useRef, useState } from "react";

import { Skeleton } from "./skeleton";
import Image from "next/image";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import type { Swiper as SwiperType } from "swiper";

import CopiedIcon from "~/copied";
import CopyIcon from "~/copy";
import FavoriteIcon from "~/favorite";
import SendIcon from "~/send";
import SliderArrowIcon from "~/slider-arrow";
import StarIcon from "~/star";

import "swiper/css";

export default function BaseInfo() {
    const images = [
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
        "/assets/img/server-1.png",
        "/assets/img/base.png",
    ];

    const [isFocused, setIsFocused] = useState(false);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const [copied, setCopied] = useState(false);
    const [isFavoriteActive, setIsFavoriteActive] = useState(false);
    const [activeBtn, setActiveBtn] = useState("Upkeep");
    const [activeImage, setActiveImage] = useState(images[0]);
    const [loading, setLoading] = useState(true);

    const nextElRef = useRef<HTMLButtonElement | null>(null);
    const prevElRef = useRef<HTMLButtonElement | null>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const swiperRef = useRef<SwiperType | null>(null);

    const buttons = ["Upkeep", "Construction", "Deployables"];
    const textToCopy = "0000HY";

    useEffect(() => {
        function handleResize() {
            setIsMobile(window.innerWidth <= 850);
        }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Ошибка копирования", err);
        }
    };

    return (
        <div className="basePageContainer">
            <div className="baseImgAndReviews">
                <div className="baseImgContainer">
                    <div className="baseMainImgContainer">
                        {loading ? (
                            <Skeleton className="baseMainImg" />
                        ) : (
                            <Image
                                src={activeImage}
                                width={1000}
                                height={1000}
                                alt="base"
                                className="baseMainImg"
                            />
                        )}
                    </div>

                    <div className="baseSlider">
                        {loading ? (
                            <Skeleton className="sliderBaseSkeleton" />
                        ) : (
                            <>
                                <div className="sliderShadow" />
                                <button className="sliderBtn sliderBtnLeft" ref={prevElRef}>
                                    <SliderArrowIcon className="baseIconSize" />
                                </button>
                                <button className="sliderBtn" ref={nextElRef}>
                                    <SliderArrowIcon className="baseIconSize" />
                                </button>
                                <Swiper
                                    modules={[Navigation, Pagination]}
                                    slidesPerView={isMobile ? 3 : 5}
                                    centeredSlides
                                    loop
                                    spaceBetween={isMobile ? 0 : 20}
                                    watchSlidesProgress
                                    slideActiveClass="active-slide"
                                    onBeforeInit={(swiper) => {
                                        swiperRef.current = swiper;
                                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                        // @ts-ignore
                                        swiper.params.navigation.prevEl = prevElRef.current;
                                        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                                        // @ts-ignore
                                        swiper.params.navigation.nextEl = nextElRef.current;
                                        swiper.navigation.init();
                                        swiper.navigation.update();
                                    }}
                                    onSlideChange={(swiper) => {
                                        const currentIndex = swiper.realIndex;
                                        setActiveImage(images[currentIndex]);
                                    }}
                                >
                                    {images.map((src, index) => (
                                        <SwiperSlide
                                            key={index}
                                            onClick={() => {
                                                setActiveImage(src);
                                                swiperRef.current?.slideToLoop(index);
                                            }}
                                        >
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
                            </>
                        )}
                    </div>
                </div>
                {isMobile ? (
                    ""
                ) : (
                    <div className="baseReviewsContainer">
                        <div className="baseReviews">
                            <h3 className="baseReviewsHeader">
                                REVIEWS <span className="reviewsCount">(12)</span>
                            </h3>

                            {loading ? (
                                Array.from({ length: 3 }).map((_, i) => (
                                    <Skeleton key={i} className="baseReviewSkeleton" />
                                ))
                            ) : (
                                <>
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
                                </>
                            )}
                        </div>

                        <div className="baseReviewsInput">
                            <div
                                className={`resultsSearch reviewInput ${isFocused ? "focused" : ""}`}
                                onClick={() => searchInputRef.current?.focus()}
                            >
                                <input
                                    ref={searchInputRef}
                                    className="resultsSearchInput"
                                    placeholder="Write a review"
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
                                            <StarIcon
                                                filled={starIndex <= (hoverRating || rating)}
                                            />
                                        </span>
                                    );
                                })}
                            </div>
                            <button className="baseReviewsSend">
                                <SendIcon />
                            </button>
                        </div>
                    </div>
                )}
            </div>
            {loading ? (
                <Skeleton className="baseInfoContainerSkeleton" />
            ) : (
                <div className="baseInfoContainer">
                    <div className="baseInfo">
                        <div className="baseFirstInfo">
                            <div className="baseFirstInfoMini">
                                <h1 className="baseName">Metal Fragments</h1>
                                <span className="baseEntities">(846 entities)</span>
                            </div>
                            {isMobile ? (
                                <div className="baseInteractMobile">
                                    <button className="baseCopy" onClick={handleCopy}>
                                        <span>{textToCopy}</span>
                                        <div className="baseCopyIconContainer">
                                            <div
                                                className="baseCopyIcon"
                                                style={{
                                                    opacity: copied ? 0 : 1,
                                                }}
                                            >
                                                <CopyIcon />
                                            </div>

                                            <div
                                                className="baseCopyIcon"
                                                style={{
                                                    opacity: copied ? 1 : 0,
                                                }}
                                            >
                                                <CopiedIcon />
                                            </div>
                                        </div>
                                    </button>
                                    <div
                                        className="resultsSettingsFavorite resultsSettingsFavoritePage"
                                        onClick={() => setIsFavoriteActive((prev) => !prev)}
                                    >
                                        <FavoriteIcon
                                            className={`favoriteIcon ${isFavoriteActive ? "active" : ""}`}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <button className="baseCopy" onClick={handleCopy}>
                                        <span>{textToCopy}</span>

                                        <div className="baseCopyIconContainer">
                                            <div
                                                className="baseCopyIcon"
                                                style={{
                                                    opacity: copied ? 0 : 1,
                                                }}
                                            >
                                                <CopyIcon />
                                            </div>

                                            <div
                                                className="baseCopyIcon"
                                                style={{
                                                    opacity: copied ? 1 : 0,
                                                }}
                                            >
                                                <CopiedIcon />
                                            </div>
                                        </div>
                                    </button>
                                    <div
                                        className="resultsSettingsFavorite resultsSettingsFavoritePage"
                                        onClick={() => setIsFavoriteActive((prev) => !prev)}
                                    >
                                        <FavoriteIcon
                                            className={`favoriteIcon ${isFavoriteActive ? "active" : ""}`}
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                        <div className="baseSecondInfo">
                            <div className="baseUser">
                                <div className="baseUserPhoto">
                                    <Image
                                        src={"/assets/img/base.png"}
                                        width={32}
                                        height={32}
                                        alt="user"
                                    />
                                </div>
                                <span>Hanks342</span>
                            </div>
                            <div className="baseTags">
                                <div className="baseTag">Duo</div>
                                <div className="baseTag">Solo</div>
                                <div className="baseTag">Farm</div>
                            </div>
                        </div>
                        <p className="baseDes">
                            Including many custom gamemodes such as a variety of FFA&apos;s,
                            Targets, Aimbots, Arenas and Scrims, this server have everything to
                            improve your PvP gameplay. You will also be able to compete for prizes
                            through our leaderboards each season
                        </p>
                    </div>
                    <div className="baseInfoMaterials">
                        <div className="baseInfoLine"></div>
                        <div className="resultsSettingsType">
                            {buttons.map((btn) => (
                                <button
                                    key={btn}
                                    className={`resultsSettingsTypeBtn ${activeBtn === btn ? "active" : ""}`}
                                    onClick={() => setActiveBtn(btn)}
                                >
                                    {btn}
                                </button>
                            ))}
                        </div>
                        <div className="baseMaterialsContainer">
                            <div className="baseMaterialsContainerMini">
                                {materialsLeft.map((material, index) => (
                                    <div
                                        key={index}
                                        className="filterMaterialContent baseMaterialContent"
                                    >
                                        <div className="baseMaterialContentLeft">
                                            <div className="filterMaterial">
                                                <Image
                                                    src={material.imgSrc}
                                                    width={32}
                                                    height={32}
                                                    alt={material.name}
                                                    className="filterImg"
                                                />
                                            </div>
                                            <span className="filterName">{material.name}</span>
                                        </div>

                                        <span className="filterName baseMaterialQuantity">
                                            {material.quantity}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="baseMaterialsContainerMini">
                                {materialsRight.map((material, index) => (
                                    <div
                                        key={index}
                                        className="filterMaterialContent baseMaterialContent"
                                    >
                                        <div className="baseMaterialContentLeft">
                                            <div className="filterMaterial">
                                                <Image
                                                    src={material.imgSrc}
                                                    width={32}
                                                    height={32}
                                                    alt={material.name}
                                                    className="filterImg"
                                                />
                                            </div>
                                            <span className="filterName">{material.name}</span>
                                        </div>

                                        <span className="filterName baseMaterialQuantity">
                                            {material.quantity}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {isMobile ? (
                <div className="baseReviewsContainer">
                    <div className="baseReviews">
                        <h3 className="baseReviewsHeader">
                            REVIEWS <span className="reviewsCount">(12)</span>
                        </h3>

                        {loading ? (
                            Array.from({ length: 3 }).map((_, i) => (
                                <Skeleton key={i} className="baseReviewSkeleton" />
                            ))
                        ) : (
                            <>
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
                            </>
                        )}
                    </div>

                    <div className="baseReviewsInput">
                        <div
                            className={`resultsSearch reviewInput ${isFocused ? "focused" : ""}`}
                            onClick={() => searchInputRef.current?.focus()}
                        >
                            <input
                                ref={searchInputRef}
                                className="resultsSearchInput"
                                placeholder="Write a review"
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
            ) : (
                ""
            )}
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

const materialsLeft = [
    { name: "Wood", imgSrc: "/assets/img/materials/wood.png", quantity: "7.6K" },
    { name: "Stones", imgSrc: "/assets/img/materials/stones.png", quantity: "60K" },
    { name: "Metal Fragments", imgSrc: "/assets/img/materials/metal.png", quantity: "8.9K" },
    {
        name: "Low Grade Fuel",
        imgSrc: "/assets/img/materials/low-grade-fuel.png",
        quantity: "150",
    },
    { name: "Sewing Kit", imgSrc: "/assets/img/materials/sewing-kit.png", quantity: "2.8K" },
    { name: "Metal Blade", imgSrc: "/assets/img/materials/metal-blade.png", quantity: "0" },
];

const materialsRight = [
    { name: "Scrap", imgSrc: "/assets/img/materials/scrap.png", quantity: "6.3K" },
    { name: "Cloth", imgSrc: "/assets/img/materials/cloth.png", quantity: "421" },
    {
        name: "High Quality Metal",
        imgSrc: "/assets/img/materials/high-metal.png",
        quantity: "9.1K",
    },
    { name: "Gears", imgSrc: "/assets/img/materials/gears.png", quantity: "654" },
    { name: "Wooden Ladder", imgSrc: "/assets/img/materials/wooden-ladder.png", quantity: "3.9K" },
    { name: "Tarp", imgSrc: "/assets/img/materials/tarp.png", quantity: "1.2K" },
];
