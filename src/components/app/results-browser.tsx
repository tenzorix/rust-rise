"use client";

import { useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import FavoriteIcon from "~/favorite";
import PlusIcon from "~/plus";
import SearchIcon from "~/search";

export default function ResultsBrowser() {
    const [activeBtn, setActiveBtn] = useState<string>("Newest");
    const [isFocused, setIsFocused] = useState(false);

    const searchInputRef = useRef<HTMLInputElement>(null);

    const buttons = ["Newest", "Popular", "Mounthly Top", "Weekly Top"];

    return (
        <div className="resultsBrowserContainer">
            <h1 className="resultsBrowserHeader">Base Browser</h1>
            <div className="resultsBrowser">
                <div className="resultsSettings">
                    <div className="resultsPick">
                        <div className="resultsSettingsType">
                            {buttons.map((btn) => (
                                <button
                                    key={btn}
                                    className={`resultsSettingsTypeBtn ${activeBtn === btn ? "active" : ""}`}
                                    onClick={() => setActiveBtn(btn)}
                                >
                                    {btn}
                                </button>
                            ))}
                        </div>

                        <div
                            className="resultsSettingsFavorite"
                            onClick={() => setActiveBtn("Favorite")}
                        >
                            <FavoriteIcon
                                className={`favoriteIcon ${activeBtn === "Favorite" ? "active" : ""}`}
                            />
                        </div>

                        <button
                            className={`resultsSettingsTypeBtn resultsSettingsTypeBtn2 ${activeBtn === "My Builds" ? "active" : ""}`}
                            onClick={() => setActiveBtn("My Builds")}
                        >
                            My Builds
                        </button>
                    </div>
                    <div className="resultsInteract">
                        <div
                            className={`resultsSearch ${isFocused ? "focused" : ""}`}
                            onClick={() => searchInputRef.current?.focus()}
                        >
                            <SearchIcon />
                            <input
                                ref={searchInputRef}
                                className="resultsSearchInput"
                                placeholder="Search"
                                onFocus={() => setIsFocused(true)}
                                onBlur={() => setIsFocused(false)}
                            />
                            <button
                                className={`resultSearchClear ${isFocused ? "active" : ""}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (searchInputRef.current) {
                                        searchInputRef.current.value = "";
                                        searchInputRef.current.blur();
                                        setIsFocused(false);
                                    }
                                }}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="8"
                                    height="8"
                                    viewBox="0 0 8 8"
                                    fill="none"
                                >
                                    <path
                                        d="M0.4697 0.4698C0.7443 0.1952 1.1791 0.1778 1.4736 0.4181L1.5303 0.4698L7.5303 6.4698L7.582 6.5265C7.8223 6.8211 7.8049 7.2558 7.5303 7.5304C7.2557 7.805 6.8209 7.8225 6.5264 7.5822L6.4697 7.5304L0.4697 1.5304L0.418 1.4738C0.1777 1.1792 0.1951 0.7444 0.4697 0.4698Z
                                        M6.4697 0.4697C6.7626 0.1768 7.2374 0.1768 7.5303 0.4697C7.8232 0.7626 7.8232 1.2373 7.5303 1.5302L1.5303 7.5302C1.2374 7.8231 0.7626 7.8231 0.4697 7.5302C0.1768 7.2373 0.1768 6.7626 0.4697 6.4697L6.4697 0.4697Z"
                                        className={`resultSearchClear ${isFocused ? "active" : ""}`}
                                    />
                                </svg>
                            </button>
                        </div>
                        <button className="resultPublish">
                            <PlusIcon />
                            <span>Publish a base</span>
                        </button>
                    </div>
                </div>
                <div className="resultsBaseContainer">
                    {bases.map((base, idx) => (
                        <Base
                            key={idx}
                            href={base.href}
                            imageSrc={base.imageSrc}
                            materials={base.materials}
                            tags={base.tags}
                            type={base.type}
                            userPhoto={base.userPhoto}
                            userName={base.userName}
                            timeAgo={base.timeAgo}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

const bases = Array.from({ length: 32 }, () => ({
    href: "/",
    imageSrc: "/assets/img/base.png",
    materials: [
        { src: "/assets/img/materials/metal.png", amount: "120K" },
        { src: "/assets/img/materials/high-metal.png", amount: "120K" },
        { src: "/assets/img/materials/stones.png", amount: "120K" },
    ],
    tags: ["Duo", "Solo", "Farm"],
    type: "Metal Fragments",
    userPhoto: "/assets/img/base.png",
    userName: "Hanks342",
    timeAgo: "2 days ago",
}));

type Material = {
    src: string;
    amount: string;
};

type BaseProps = {
    href: string;
    imageSrc: string;
    materials: Material[];
    tags: string[];
    type: string;
    userPhoto: string;
    userName: string;
    timeAgo: string;
};

function Base({ href, imageSrc, materials, tags, type, userPhoto, userName, timeAgo }: BaseProps) {
    return (
        <Link href={href} className="baseContainer">
            <div className="baseUp">
                <Image src={imageSrc} width={350} height={350} alt="base" className="baseImg" />
                <div className="baseMaterials">
                    {materials.map((mat, idx) => (
                        <div className="baseMaterial" key={idx}>
                            <Image
                                src={mat.src}
                                width={32}
                                height={32}
                                alt="material"
                                className="baseMaterialImg"
                            />
                            <span>{mat.amount}</span>
                        </div>
                    ))}
                </div>

                <div className="resultsSettingsFavorite resultsSettingsFavoriteBase">
                    <FavoriteIcon className={`favoriteIcon`} />
                </div>
            </div>
            <div className="baseDown">
                <div className="baseTags">
                    {tags.map((tag, idx) => (
                        <div className="baseTag" key={idx}>
                            {tag}
                        </div>
                    ))}
                </div>
                <span className="baseType">{type}</span>
                <div className="baseUserInfo">
                    <div className="baseUser">
                        <div className="baseUserPhoto">
                            <Image src={userPhoto} width={32} height={32} alt="user" />
                        </div>
                        <span>{userName}</span>
                    </div>
                    <span className="baseTime">{timeAgo}</span>
                </div>
            </div>
        </Link>
    );
}
