import type {
    ScheduleCalendarDay,
    ScheduleCalendarRow,
    ScheduleDataItem,
} from "@/components/app/types";

export const GAMEMODE_OPTIONS = ["Gamemode 1", "Gamemode 2", "Gamemode 3"] as const;

export const WEEK_DAYS = [
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
    "SUNDAY",
] as const;

export const DEFAULT_TIME_LABEL = "00:00 AM";

export const SCHEDULE_SLIDES: ScheduleDataItem[] = [
    { date: "05.03 - 11.03", week: "WEEK 1" },
    { date: "12.03 - 19.03", week: "WEEK 2" },
    { date: "20.03 - 26.03", week: "WEEK 3" },
    { date: "27.03 - 02.04", week: "WEEK 4" },
    { date: "05.03 - 11.03", week: "WEEK 1" },
    { date: "12.03 - 19.03", week: "WEEK 2" },
    { date: "20.03 - 26.03", week: "WEEK 3" },
    { date: "27.03 - 02.04", week: "WEEK 4" },
];

const createEmptyDay = (): ScheduleCalendarDay => ({});

const createEmptyRow = (): ScheduleCalendarRow => ({
    time: DEFAULT_TIME_LABEL,
    days: Array.from({ length: WEEK_DAYS.length }, () => createEmptyDay()),
});

export const CALENDAR_ROWS: ScheduleCalendarRow[] = [
    {
        time: DEFAULT_TIME_LABEL,
        days: [
            {
                hasEvent: true,
                event: {
                    title: "Daily Restart",
                    description: "Every US servers Restart",
                    imageSrc: "/assets/img/usa.png",
                    imageAlt: "flag",
                    width: 50,
                    height: 50,
                },
            },
            ...Array.from({ length: WEEK_DAYS.length - 1 }, () => createEmptyDay()),
        ],
    },
    ...Array.from({ length: 8 }, () => createEmptyRow()),
];
