"use client";

import type { ScheduleFiltersProps } from "./../types";
import { ScheduleTimeCards } from "./schedule-time-cards";

import { GAMEMODE_OPTIONS } from "@/constants/schedule";

import ArrowDownIcon from "~/arrowDown";
import SliderArrowIcon from "~/slider-arrow";

import styles from "../../../../public/shared/styles/schedule.module.scss";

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
        <div className={styles.scheduleSettings}>
            <div className={`navWrapper ${styles.scheduleWrapper}`}>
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
            <div className={styles.scheduleTime}>
                <div className={styles.scheduleTimeFadeLeft}></div>
                <div className={styles.scheduleTimeFadeRight}></div>
                <button
                    className={`${styles.scheduleTimeBtn} ${styles.scheduleTimeBtnLeft}`}
                    ref={prevElRef}
                >
                    <SliderArrowIcon className="baseIconSize" />
                </button>
                <button
                    className={`${styles.scheduleTimeBtn} ${styles.scheduleTimeBtnRight}`}
                    ref={nextElRef}
                >
                    <SliderArrowIcon className="baseIconSize" />
                </button>
                <ScheduleTimeCards
                    loading={loading}
                    scheduleData={scheduleData}
                    activeIndex={activeIndex}
                    onSlideChange={onSlideChange}
                    prevElRef={prevElRef}
                    nextElRef={nextElRef}
                />
            </div>
        </div>
    );
}
