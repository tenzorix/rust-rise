"use client";

import { useEffect, useRef, useState } from "react";

import { Skeleton } from "../skeleton";
import { ReviewsSection } from "./reviews-section";
import Image from "next/image";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import type { Swiper as SwiperType } from "swiper";

import { useResize } from "@/hooks/useResize";

import {
    BASE_INFO_BUTTONS,
    BASE_INFO_IMAGES,
    BASE_INFO_MATERIALS_LEFT,
    BASE_INFO_MATERIALS_RIGHT,
    BASE_INFO_REVIEWS,
} from "@/constants/base-info";

import CopiedIcon from "~/copied";
import CopyIcon from "~/copy";
import FavoriteIcon from "~/favorite";
import SliderArrowIcon from "~/slider-arrow";

import "swiper/css";

export default function BaseInfo() {
    const { isMobile } = useResize();
    const [copied, setCopied] = useState(false);
    const [isFavoriteActive, setIsFavoriteActive] = useState(false);
    const [activeBtn, setActiveBtn] = useState(BASE_INFO_BUTTONS[0] ?? "Upkeep");
    const [activeImage, setActiveImage] = useState(BASE_INFO_IMAGES[0] ?? "/assets/img/base.png");
    const [loading, setLoading] = useState(true);

    const nextElRef = useRef<HTMLButtonElement | null>(null);
    const prevElRef = useRef<HTMLButtonElement | null>(null);
    const swiperRef = useRef<SwiperType | null>(null);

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
                                        setActiveImage(
                                            BASE_INFO_IMAGES[currentIndex] ??
                                                BASE_INFO_IMAGES[0] ??
                                                activeImage,
                                        );
                                    }}
                                >
                                    {BASE_INFO_IMAGES.map((src, index) => (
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
                {!isMobile && <ReviewsSection reviews={BASE_INFO_REVIEWS} loading={loading} />}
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
                            {BASE_INFO_BUTTONS.map((btn) => (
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
                                {BASE_INFO_MATERIALS_LEFT.map((material, index) => (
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
                                {BASE_INFO_MATERIALS_RIGHT.map((material, index) => (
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
            {isMobile ? <ReviewsSection reviews={BASE_INFO_REVIEWS} loading={loading} /> : null}
        </div>
    );
}

// TODO: всё ещё очень большой компонент
