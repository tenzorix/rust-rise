"use client";

import { Skeleton } from "../skeleton";
import type { ScheduleCalendarProps } from "./../types";
import Image from "next/image";

import { CALENDAR_ROWS, WEEK_DAYS } from "@/constants/schedule";

import styles from "../../../../public/shared/styles/schedule.module.scss";

export function ScheduleCalendar({ loading }: ScheduleCalendarProps) {
    if (loading) {
        return <Skeleton className={styles.scheduleDaysSkeleton} />;
    }

    return (
        <div className={styles.scheduleDaysContainer}>
            <div className={styles.scheduleDaysRowWeek}>
                <div className={styles.scheduleDaysTime}></div>
                <div className={`${styles.scheduleDays} ${styles.scheduleDaysWeek}`}>
                    {WEEK_DAYS.map((day, index) => (
                        <div
                            key={day}
                            className={`${styles.scheduleDayOfWeek}${
                                index === 0 ? ` ${styles.scheduleDayOfWeekActive}` : ""
                            }`}
                        >
                            {day}
                        </div>
                    ))}
                </div>
            </div>
            {CALENDAR_ROWS.map((row, rowIndex) => (
                <div className={styles.scheduleDaysRow} key={`${row.time}-${rowIndex}`}>
                    <div className={styles.scheduleDaysTime}>{row.time}</div>
                    <div className={styles.scheduleDays}>
                        {row.days.map((day, dayIndex) => {
                            const dayClasses = [styles.scheduleDay];

                            if (dayIndex === 0) {
                                dayClasses.push(styles.scheduleDayActive);
                            }

                            if (day.hasEvent) {
                                dayClasses.push("hasContent");
                                dayClasses.push(styles.scheduleDayContent);
                            }

                            const dayClassName = dayClasses.join(" ");

                            if (day.hasEvent && day.event) {
                                const { title, description, imageSrc, imageAlt, width, height } =
                                    day.event;

                                return (
                                    <div
                                        className={dayClassName}
                                        key={`day-${rowIndex}-${dayIndex}`}
                                    >
                                        <div className={styles.scheduleDayInfo}>
                                            <span className={styles.scheduleDayInfoHeader}>
                                                {title}
                                            </span>
                                            <span className={styles.scheduleDayInfoText}>
                                                {description}
                                            </span>
                                        </div>
                                        <Image
                                            src={imageSrc}
                                            className={styles.scheduleFlag}
                                            width={width}
                                            height={height}
                                            alt={imageAlt}
                                        />
                                    </div>
                                );
                            }

                            return (
                                <div className={dayClassName} key={`day-${rowIndex}-${dayIndex}`} />
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}
