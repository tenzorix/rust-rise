"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "../skeleton";
import Base from "./base";

export default function BaseSimilar() {
    const [loading, setLoading] = useState(true);
    const [favoriteBaseIds, setFavoriteBaseIds] = useState<Record<string, boolean>>(() =>
        Object.fromEntries(bases.map((base) => [base.id, false])),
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
                    ? bases.map((base) => (
                          <Skeleton key={`${base.id}-skeleton`} className="baseSimilarSkeleton" />
                      ))
                    : bases.map((base) => (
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

const bases = Array.from({ length: 5 }, (_, index) => ({
    id: `similar-${index}`,
    href: "/base-browser/base",
    imageSrc: "/assets/img/base.png",
    materials: [
        { src: "/assets/img/materials/metal.png", amount: "120K" },
        { src: "/assets/img/materials/high-metal.png", amount: "120K" },
        { src: "/assets/img/materials/stones.png", amount: "120K" },
    ],
    tags: ["Duo", "Solo", "Farm"],
    name: "Metal Fragments",
    userPhoto: "/assets/img/base.png",
    userName: "Hanks342",
    timeAgo: "2 days ago",
}));
