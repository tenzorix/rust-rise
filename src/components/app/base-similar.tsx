"use client";

import { useEffect, useState } from "react";

import Base from "./base";
import { Skeleton } from "./skeleton";

export default function BaseSimilar() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="baseSimilar">
            <h1 className="baseSimilarHeader">Similar Bases</h1>
            <div className="basesSimilarContainer">
                {loading
                    ? Array.from({ length: bases.length }).map((_, i) => (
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
                          />
                      ))}
            </div>
        </div>
    );
}

const bases = Array.from({ length: 5 }, () => ({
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
