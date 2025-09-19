"use client";

import { Skeleton } from "../skeleton";
import type { ScheduleCalendarProps } from "./../types";
import Image from "next/image";

import { CALENDAR_ROWS, WEEK_DAYS } from "@/constants/schedule";

export function ScheduleCalendar({ loading }: ScheduleCalendarProps) {
    if (loading) {
        return <Skeleton className="scheduleDaysSkeleton" />;
    }

    return (
        <div className="scheduleDaysContainer">
            <div className="scheduleDaysRowWeek">
                <div className="scheduleDaysTime"></div>
                <div className="scheduleDays scheduleDaysWeek">
                    {WEEK_DAYS.map((day, index) => (
                        <div
                            key={day}
                            className={`scheduleDayOfWeek${
                                index === 0 ? " scheduleDayOfWeekActive" : ""
                            }`}
                        >
                            {day}
                        </div>
                    ))}
                </div>
            </div>
            {CALENDAR_ROWS.map((row, rowIndex) => (
                <div className="scheduleDaysRow" key={`${row.time}-${rowIndex}`}>
                    <div className="scheduleDaysTime">{row.time}</div>
                    <div className="scheduleDays">
                        {row.days.map((day, dayIndex) => {
                            const dayClasses = ["scheduleDay"];

                            if (dayIndex === 0) {
                                dayClasses.push("scheduleDayActive");
                            }

                            if (day.hasEvent) {
                                dayClasses.push("hasContent", "scheduleDayContent");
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
                                        <div className="scheduleDayInfo">
                                            <span className="scheduleDayInfoHeader">{title}</span>
                                            <span className="scheduleDayInfoText">
                                                {description}
                                            </span>
                                        </div>
                                        <Image
                                            src={imageSrc}
                                            className="scheduleFlag"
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
