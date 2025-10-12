"use client";

import { useEffect, useRef, useState } from "react";

import { ScheduleCalendar } from "./schedule-calendar";
import { ScheduleFilters } from "./schedule-filters";

import { SCHEDULE_SLIDES } from "@/constants/schedule";

import styles from "../../../../public/shared/styles/schedule.module.scss";

export default function Schedule() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(1);
    const [loading, setLoading] = useState(true);
    const nextElRef = useRef<HTMLButtonElement | null>(null);
    const prevElRef = useRef<HTMLButtonElement | null>(null);

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={styles.scheduleContainer}>
            <h1 className={styles.scheduleHeader}>SCHEDULE</h1>
            <div className={styles.schedule}>
                <ScheduleFilters
                    isOpen={isOpen}
                    onToggleDropdown={toggleDropdown}
                    loading={loading}
                    scheduleData={SCHEDULE_SLIDES}
                    activeIndex={activeIndex}
                    onSlideChange={setActiveIndex}
                    prevElRef={prevElRef}
                    nextElRef={nextElRef}
                />
                <ScheduleCalendar loading={loading} />
            </div>
        </div>
    );
}
