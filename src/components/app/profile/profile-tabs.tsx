"use client";

import type { ProfileTabsProps } from "../../../components/app/types";
import { MyBasesTab } from "./tabs/my-bases";
import { NotificationTab } from "./tabs/notification";
import { PurchasesTab } from "./tabs/purchases";
import { SessionsTab } from "./tabs/sessions";
import { SubmissionTab } from "./tabs/submission";
import { SubscriptionsTab } from "./tabs/subscriptions";
import { TradeLinkTab } from "./tabs/trade-link";
import { TransactionTab } from "./tabs/transaction";

export default function ProfileTabs({ activeTab, isMobile }: ProfileTabsProps) {
    switch (activeTab) {
        case "trade":
            return <TradeLinkTab />;
        case "notification":
            return <NotificationTab />;
        case "transaction":
            return <TransactionTab />;
        case "purchases":
            return <PurchasesTab isMobile={isMobile} />;
        case "submission":
            return <SubmissionTab isMobile={isMobile} />;
        case "subscriptions":
            return <SubscriptionsTab />;
        case "sessions":
            return <SessionsTab isMobile={isMobile} />;
        case "bases":
            return <MyBasesTab />;
        default:
            return <TradeLinkTab />;
    }
}
