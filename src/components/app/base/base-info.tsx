"use client";

import { useEffect, useRef, useState } from "react";

import { Skeleton } from "../skeleton";
import BaseInfoDetails from "./base-info-details";
import { ReviewsSection } from "./reviews-section";
import Image from "next/image";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import type { Swiper as SwiperType } from "swiper";

import { useResize } from "@/hooks/useResize";

import { BASE_INFO_IMAGES, BASE_INFO_REVIEWS } from "@/constants/base-info";

import SliderArrowIcon from "~/slider-arrow";

import "swiper/css";

export default function BaseInfo() {
    const { isMobile } = useResize();
    const [activeImage, setActiveImage] = useState(BASE_INFO_IMAGES[0] ?? "/assets/img/base.png");
    const [loading, setLoading] = useState(true);

    const nextElRef = useRef<HTMLButtonElement | null>(null);
    const prevElRef = useRef<HTMLButtonElement | null>(null);
    const swiperRef = useRef<SwiperType | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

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
            {loading ? <Skeleton className="baseInfoContainerSkeleton" /> : <BaseInfoDetails />}
            {isMobile ? <ReviewsSection reviews={BASE_INFO_REVIEWS} loading={loading} /> : null}
        </div>
    );
}
