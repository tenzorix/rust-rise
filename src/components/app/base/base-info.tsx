"use client";

import { useEffect, useRef, useState } from "react";

import { Skeleton } from "../skeleton";
import type { BaseInfoMaterial, ReviewItem } from "./../types";
import { ReviewsSection } from "./reviews-section";
import Image from "next/image";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import type { Swiper as SwiperType } from "swiper";

import { useResize } from "@/hooks/useResize";

import CopiedIcon from "~/copied";
import CopyIcon from "~/copy";
import FavoriteIcon from "~/favorite";
import SliderArrowIcon from "~/slider-arrow";

import "swiper/css";

const reviews: ReviewItem[] = [
    {
        userName: "Hanks342",
        userPhoto: "/assets/img/base.png",
        rating: 5,
        text: "Including many custom gamemodes such as a variety of FFA's, Targets, Aimbots, Arenas and Scrims, this server have everything to improve your PvP gameplay. You will also be able to compete for prizes through our leaderboards each season",
    },
    {
        userName: "Magpie",
        userPhoto: "/assets/img/server-1.png",
        rating: 4,
        text: "Great spot to practice building under pressure. The community is friendly and the admin team keeps things fair.",
    },
    {
        userName: "BlueYeti",
        userPhoto: "/assets/img/base.png",
        rating: 5,
        text: "The arenas rotate often so it never gets boring. Leaderboards are a nice touch for tracking progress.",
    },
    {
        userName: "RustyWrench",
        userPhoto: "/assets/img/server-1.png",
        rating: 5,
        text: "Loads quickly and runs smoothly even during peak hours. Definitely recommend for anyone wanting to warm up before wipes.",
    },
];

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

    const { isMobile } = useResize();
    const [copied, setCopied] = useState(false);
    const [isFavoriteActive, setIsFavoriteActive] = useState(false);
    const [activeBtn, setActiveBtn] = useState("Upkeep");
    const [activeImage, setActiveImage] = useState(images[0]);
    const [loading, setLoading] = useState(true);

    const nextElRef = useRef<HTMLButtonElement | null>(null);
    const prevElRef = useRef<HTMLButtonElement | null>(null);
    const swiperRef = useRef<SwiperType | null>(null);

    const buttons = ["Upkeep", "Construction", "Deployables"];
    const textToCopy = "0000HY";

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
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
                                <button
                                    className="sliderBtn sliderBtnLeft"
                                    ref={prevElRef}
                                    aria-label="Previous image"
                                    title="Previous image"
                                >
                                    <SliderArrowIcon className="baseIconSize" />
                                </button>
                                <button
                                    className="sliderBtn"
                                    ref={nextElRef}
                                    aria-label="Next image"
                                    title="Next image"
                                >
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
                                    aria-label="Base image gallery"
                                    onBeforeInit={(swiper) => {
                                        swiperRef.current = swiper;

                                        const navigation = swiper.params.navigation;

                                        if (navigation && typeof navigation !== "boolean") {
                                            navigation.prevEl = prevElRef.current;
                                            navigation.nextEl = nextElRef.current;
                                        }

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
                {!isMobile && <ReviewsSection reviews={reviews} loading={loading} />}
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
            {isMobile ? <ReviewsSection reviews={reviews} loading={loading} /> : null}
        </div>
    );
}

const materialsLeft: BaseInfoMaterial[] = [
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

const materialsRight: BaseInfoMaterial[] = [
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

// TODO: много строк кода, нужно оптимизировать
