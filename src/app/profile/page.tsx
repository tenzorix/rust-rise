import { Suspense } from "react";

import Profile from "@/components/app/profile/profile";

export default function ProfilePage() {
    return (
        <div className="profilePage">
            <Suspense fallback={null}>
                <Profile />
            </Suspense>
        </div>
    );
}
