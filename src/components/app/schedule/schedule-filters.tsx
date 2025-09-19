"use client";

import { Skeleton } from "../skeleton";
import type { ScheduleFiltersProps } from "./../types";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { GAMEMODE_OPTIONS } from "@/constants/schedule";

import ArrowDownIcon from "~/arrowDown";
import SliderArrowIcon from "~/slider-arrow";

import "swiper/css";

export function ScheduleFilters({
    isOpen,
    onToggleDropdown,
    loading,
    scheduleData,
    activeIndex,
    onSlideChange,
    prevElRef,
    nextElRef,
}: ScheduleFiltersProps) {
    return (
        <div className="scheduleSettings">
            <div className="navWrapper scheduleWrapper">
                <button
                    className={`scheduleGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                    onClick={onToggleDropdown}
                >
                    <span>Gamemodes</span>
                    <div
                        style={{
                            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                        className="baseIconSize"
                    >
                        <ArrowDownIcon />
                    </div>
                </button>

                {isOpen && (
                    <div className="navDropdown scheduleDropdown">
                        {GAMEMODE_OPTIONS.map((gamemode) => (
                            <button
                                key={gamemode}
                                className="navDropdownBtn"
                                onClick={onToggleDropdown}
                            >
                                {gamemode}
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className="scheduleTime">
                <div className="scheduleTimeFadeLeft"></div>
                <div className="scheduleTimeFadeRight"></div>
                <button className="scheduleTimeBtn scheduleTimeBtnLeft" ref={prevElRef}>
                    <SliderArrowIcon className="baseIconSize" />
                </button>
                <button className="scheduleTimeBtn scheduleTimeBtnRight" ref={nextElRef}>
                    <SliderArrowIcon className="baseIconSize" />
                </button>
                <div className="scheduleTimeCards">
                    {loading ? (
                        <Skeleton className="scheduleTimeSkeleton" />
                    ) : (
                        <Swiper
                            modules={[Navigation]}
                            slidesPerView={3}
                            spaceBetween={1}
                            centeredSlides
                            loop
                            onSlideChange={(swiper) => onSlideChange(swiper.realIndex)}
                            onBeforeInit={(swiper) => {
                                if (typeof swiper.params.navigation !== "boolean") {
                                    const navigationParams = swiper.params.navigation ?? {};
                                    swiper.params.navigation = {
                                        ...navigationParams,
                                        prevEl: prevElRef.current ?? undefined,
                                        nextEl: nextElRef.current ?? undefined,
                                    };
                                }

                                if (prevElRef.current && nextElRef.current && swiper.navigation) {
                                    swiper.navigation.init();
                                    swiper.navigation.update();
                                }
                            }}
                        >
                            {scheduleData.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <div
                                        className={`scheduleTimeCard ${
                                            index === activeIndex ? "scheduleTimeCardActive" : ""
                                        }`}
                                    >
                                        <span
                                            className={`scheduleTimeCardDate ${
                                                index === activeIndex
                                                    ? "scheduleTimeCardDateActive"
                                                    : ""
                                            }`}
                                        >
                                            {item.date}
                                        </span>
                                        <span
                                            className={`scheduleTimeCardWeek ${
                                                index === activeIndex
                                                    ? "scheduleTimeCardWeekActive"
                                                    : ""
                                            }`}
                                        >
                                            {item.week}
                                        </span>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    )}
                </div>
            </div>
        </div>
    );
}
