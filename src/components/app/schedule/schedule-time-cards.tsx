import { Skeleton } from "../skeleton";
import type { ScheduleTimeCardsProps } from "../types";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import styles from "../../../../public/shared/styles/schedule.module.scss";
import "swiper/css";

export function ScheduleTimeCards({
    loading,
    scheduleData,
    activeIndex,
    onSlideChange,
    prevElRef,
    nextElRef,
}: ScheduleTimeCardsProps) {
    return (
        <div className={styles.scheduleTimeCards}>
            {loading ? (
                <Skeleton className={styles.scheduleTimeSkeleton} />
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
                                className={
                                    index === activeIndex
                                        ? `${styles.scheduleTimeCard} ${styles.scheduleTimeCardActive}`
                                        : styles.scheduleTimeCard
                                }
                            >
                                <span
                                    className={
                                        index === activeIndex
                                            ? `${styles.scheduleTimeCardDate} ${styles.scheduleTimeCardDateActive}`
                                            : styles.scheduleTimeCardDate
                                    }
                                >
                                    {item.date}
                                </span>
                                <span
                                    className={
                                        index === activeIndex
                                            ? `${styles.scheduleTimeCardWeek} ${styles.scheduleTimeCardWeekActive}`
                                            : styles.scheduleTimeCardWeek
                                    }
                                >
                                    {item.week}
                                </span>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </div>
    );
}
