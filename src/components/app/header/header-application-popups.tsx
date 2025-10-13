"use client";

import type { HeaderApplicationPopupsProps } from "./../types";
import { ConfirmPopup } from "./confirm-popup";
import { JobApplicationPopup } from "./job-application-popup";
import { StaffApplicationPopup } from "./staff-application-popup";

export function ApplicationPopups({ popups }: HeaderApplicationPopupsProps) {
    const { job, staff, confirm } = popups;

    return (
        <>
            <JobApplicationPopup popupOpen={job.open} onClose={job.onClose} />
            <StaffApplicationPopup popupOpen={staff.open} onClose={staff.onClose} />
            <ConfirmPopup text={confirm.text} popupOpen={confirm.open} onClose={confirm.onClose} />
        </>
    );
}
