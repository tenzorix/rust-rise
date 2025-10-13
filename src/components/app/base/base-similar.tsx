"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../skeleton";
import Base from "./base";

import { BASE_SIMILAR_ITEMS } from "@/constants/base-similar";

export default function BaseSimilar() {
    const [loading, setLoading] = useState(true);
    const [favoriteBaseIds, setFavoriteBaseIds] = useState<Record<string, boolean>>(() =>
        Object.fromEntries(BASE_SIMILAR_ITEMS.map((base) => [base.id, false] as const)),
    );

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleFavoriteToggle = (id: string) => {
        setFavoriteBaseIds((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <div className="baseSimilar">
            <h1 className="baseSimilarHeader">Similar Bases</h1>
            <div className="basesSimilarContainer">
                {loading
                    ? BASE_SIMILAR_ITEMS.map((base) => (
                          <Skeleton key={`${base.id}-skeleton`} className="baseSimilarSkeleton" />
                      ))
                    : BASE_SIMILAR_ITEMS.map((base) => (
                          <Base
                              key={base.id}
                              href={base.href}
                              imageSrc={base.imageSrc}
                              materials={base.materials}
                              tags={base.tags}
                              name={base.name}
                              userPhoto={base.userPhoto}
                              userName={base.userName}
                              timeAgo={base.timeAgo}
                              isFavorite={favoriteBaseIds[base.id]}
                              onFavoriteToggle={() => handleFavoriteToggle(base.id)}
                          />
                      ))}
            </div>
        </div>
    );
}
