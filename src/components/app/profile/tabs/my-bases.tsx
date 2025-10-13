"use client";

import { useEffect, useState } from "react";

import Base from "../../base/base";
import { Skeleton } from "../../skeleton";
import { Confirm } from "../profile-modals";

import { bases } from "@/constants/profile";

export function MyBasesTab() {
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupText, setPopupText] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const openPopup = (text: string) => {
        setPopupText(text);
        setPopupOpen(true);
    };

    return (
        <div className="myBasesContainer">
            <h2 className="profileHeader profileHeaderPd">MY BASES</h2>
            <div className="resultsBaseContainer myBases">
                {loading
                    ? Array.from({ length: 6 }).map((_, i) => (
                          <Skeleton key={i} className="baseSimilarSkeleton" />
                      ))
                    : bases.map((base, idx) => (
                          <Base
                              key={idx}
                              href={base.href}
                              imageSrc={base.imageSrc}
                              materials={base.materials}
                              tags={base.tags}
                              name={base.name}
                              userPhoto={base.userPhoto}
                              userName={base.userName}
                              timeAgo={base.timeAgo}
                              isMy={base.isMy}
                              onDelete={() =>
                                  openPopup(`Are you sure you want to Delete this base?`)
                              }
                          />
                      ))}
            </div>

            <Confirm text={popupText} popupOpen={popupOpen} onClose={() => setPopupOpen(false)} />
        </div>
    );
}
