"use client";

import { useEffect, useRef, useState } from "react";

import { Skeleton } from "./skeleton";
import Image from "next/image";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import ArrowDownIcon from "~/arrowDown";
import SliderArrowIcon from "~/slider-arrow";

import "swiper/css";

export default function Schedule() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(1);
    const [loading, setLoading] = useState(true);
    const nextElRef = useRef<HTMLButtonElement | null>(null);
    const prevElRef = useRef<HTMLButtonElement | null>(null);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };
    const scheduleData = [
        { date: "05.03 - 11.03", week: "WEEK 1" },
        { date: "12.03 - 19.03", week: "WEEK 2" },
        { date: "20.03 - 26.03", week: "WEEK 3" },
        { date: "27.03 - 02.04", week: "WEEK 4" },
        { date: "05.03 - 11.03", week: "WEEK 1" },
        { date: "12.03 - 19.03", week: "WEEK 2" },
        { date: "20.03 - 26.03", week: "WEEK 3" },
        { date: "27.03 - 02.04", week: "WEEK 4" },
    ];

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="scheduleContainer">
            <h1 className="scheduleHeader">SCHEDULE</h1>
            <div className="schedule">
                <div className="scheduleSettings">
                    <div className="navWrapper scheduleWrapper">
                        <button
                            className={`scheduleGamemodes ${isOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                            onClick={toggleDropdown}
                        >
                            <span>Gamemodes</span>
                            <div
                                style={{
                                    transition: "0.3s",
                                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                    transformOrigin: "50% 50%",
                                }}
                                className="baseIconSize"
                            >
                                <ArrowDownIcon />
                            </div>
                        </button>

                        {isOpen && (
                            <div className="navDropdown scheduleDropdown">
                                <button className="navDropdownBtn" onClick={toggleDropdown}>
                                    Gamemode 1
                                </button>
                                <button className="navDropdownBtn" onClick={toggleDropdown}>
                                    Gamemode 2
                                </button>
                                <button className="navDropdownBtn" onClick={toggleDropdown}>
                                    Gamemode 3
                                </button>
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
                                    centeredSlides={true}
                                    loop={true}
                                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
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
                                    {scheduleData.map((item, index) => (
                                        <SwiperSlide key={index}>
                                            <div
                                                className={`scheduleTimeCard ${
                                                    index === activeIndex
                                                        ? "scheduleTimeCardActive"
                                                        : ""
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
                        <div className="scheduleBtnSpace">
                            <button className="scheduleTimeBtn" ref={nextElRef}>
                                <SliderArrowIcon />
                            </button>
                        </div>
                    </div>
                </div>
                {loading ? (
                    <Skeleton className="scheduleDaysSkeleton" />
                ) : (
                    <div className="scheduleDaysContainer">
                        <div className="scheduleDaysRowWeek">
                            <div className="scheduleDaysTime"></div>
                            <div className="scheduleDays scheduleDaysWeek">
                                <div className="scheduleDayOfWeek scheduleDayOfWeekActive">
                                    MONDAY
                                </div>
                                <div className="scheduleDayOfWeek">TUESDAY</div>
                                <div className="scheduleDayOfWeek ">WEDNESDAY</div>
                                <div className="scheduleDayOfWeek">THURSDAY</div>
                                <div className="scheduleDayOfWeek">FRIDAY</div>
                                <div className="scheduleDayOfWeek">SATURDAY</div>
                                <div className="scheduleDayOfWeek">SUNDAY</div>
                            </div>
                        </div>
                        <div className="scheduleDaysRow">
                            <div className="scheduleDaysTime">00:00 AM</div>
                            <div className="scheduleDays">
                                <div
                                    className={`scheduleDay scheduleDayActive ${
                                        true ? "hasContent" : ""
                                    } scheduleDayContent`}
                                >
                                    <div className="scheduleDayInfo">
                                        <span className="scheduleDayInfoHeader">Daily Restart</span>
                                        <span className="scheduleDayInfoText">
                                            Every US servers Restart
                                        </span>
                                    </div>
                                    <Image
                                        src={"/assets/img/usa.png"}
                                        className="scheduleFlag"
                                        width={50}
                                        height={50}
                                        alt="flag"
                                    />
                                </div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                            </div>
                        </div>
                        <div className="scheduleDaysRow">
                            <div className="scheduleDaysTime">00:00 AM</div>
                            <div className="scheduleDays">
                                <div className="scheduleDay scheduleDayActive"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                            </div>
                        </div>
                        <div className="scheduleDaysRow">
                            <div className="scheduleDaysTime">00:00 AM</div>
                            <div className="scheduleDays">
                                <div className="scheduleDay scheduleDayActive"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                            </div>
                        </div>
                        <div className="scheduleDaysRow">
                            <div className="scheduleDaysTime">00:00 AM</div>
                            <div className="scheduleDays">
                                <div className="scheduleDay scheduleDayActive"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                            </div>
                        </div>
                        <div className="scheduleDaysRow">
                            <div className="scheduleDaysTime">00:00 AM</div>
                            <div className="scheduleDays">
                                <div className="scheduleDay scheduleDayActive"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                            </div>
                        </div>
                        <div className="scheduleDaysRow">
                            <div className="scheduleDaysTime">00:00 AM</div>
                            <div className="scheduleDays">
                                <div className="scheduleDay scheduleDayActive"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                            </div>
                        </div>
                        <div className="scheduleDaysRow">
                            <div className="scheduleDaysTime">00:00 AM</div>
                            <div className="scheduleDays">
                                <div className="scheduleDay scheduleDayActive"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                            </div>
                        </div>
                        <div className="scheduleDaysRow">
                            <div className="scheduleDaysTime">00:00 AM</div>
                            <div className="scheduleDays">
                                <div className="scheduleDay scheduleDayActive"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                            </div>
                        </div>
                        <div className="scheduleDaysRow">
                            <div className="scheduleDaysTime">00:00 AM</div>
                            <div className="scheduleDays">
                                <div className="scheduleDay scheduleDayActive"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                                <div className="scheduleDay"></div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
