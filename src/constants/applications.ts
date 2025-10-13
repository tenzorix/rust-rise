import type { JobApplicationField, StaffApplicationField } from "@/components/app/types";

export const JOB_APPLICATION_POSITIONS = ["job 1", "job 2", "job 3"];
export const JOB_APPLICATION_FIELDS: JobApplicationField[] = [
    { label: "Steam Account", placeholder: "(Link)" },
    { label: "Discord Name/ID", placeholder: "Discord Name/ID" },
    { label: "Job position", placeholder: "" },
    { label: "Experience/Portfolio", placeholder: "Write here" },
    { label: "Availability (schedules)", placeholder: "Write here" },
];

export const STAFF_SERVER_OPTIONS = [
    "Training grounds",
    "Server 2",
    "Server 3",
    "Server 4",
    "Server 5",
];

export const STAFF_BIRTHDAY_DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1));

export const STAFF_BIRTHDAY_MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

export const STAFF_BIRTHDAY_YEARS = Array.from({ length: 80 }, (_, i) => String(2025 - i));

export const STAFF_APPLICATION_FIELDS: StaffApplicationField[] = [
    { label: "What's your Steam Account?", placeholder: "(Link)" },
    { label: "Do you have any alt accounts? If so link them bellow", placeholder: "(Link)" },
    { label: "What's your Discord Name/ID", placeholder: "Discord Name/ID" },
    { label: "What's your Age?", placeholder: "" },
    { label: "What's your Email?", placeholder: "Write here" },
    { label: "Where are you from? (Country and Time Zone)", placeholder: "Write here" },
    { label: "What can you bring to the team at RUSTRISE.GG?", placeholder: "Write here" },
    { label: "What server would you like to be staff on?", placeholder: "" },
    {
        label: "Do you currently have a position at another rust server/ organization? If yes, please state them below with your role title.",
        placeholder: "Write here",
    },
    {
        label: "Do you have previous experience with moderating or administrating? If yes, explain...",
        placeholder: "Write here",
    },
    { label: "Why do you want to join the team at RUSTRISE.GG?", placeholder: "Write here" },
];
