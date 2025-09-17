"use client";

import { useEffect, useRef, useState } from "react";

import Base from "./base";
import { Skeleton } from "./skeleton";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import ArrowDownIcon from "~/arrowDown";
import CloseIcon from "~/close";
import FavoriteIcon from "~/favorite";
import PhotoIcon from "~/photo";
import PlusIcon from "~/plus";
import SearchIcon from "~/search";

export default function ResultsBrowser() {
    const [activeBtn, setActiveBtn] = useState<string>("Newest");
    const [isFocused, setIsFocused] = useState(false);
    const [popupOpen, setPopupOpen] = useState(false);
    const [tagsOpen, setTagsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const searchInputRef = useRef<HTMLInputElement>(null);

    const buttons = ["Newest", "Popular", "Monthly Top", "Weekly Top"];

    const filteredBases = bases.filter((base) =>
        base.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
    useEffect(() => {
        function handleResize() {
            setIsMobile(window.innerWidth <= 850);
        }
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <div className="resultsBrowserContainer">
                <h1 className="resultsBrowserHeader">Base Browser</h1>
                <div className="resultsBrowser">
                    <div className="resultsSettings">
                        <div className="resultsPick">
                            {isMobile ? (
                                <div className="navWrapper leaderboardDropdown">
                                    <button
                                        className={`scheduleGamemodes ${tagsOpen ? "navBtnActive scheduleBtnWrapper" : ""}`}
                                        onClick={() => setTagsOpen(!tagsOpen)}
                                    >
                                        <span>Newest</span>
                                        <div
                                            style={{
                                                transition: "0.3s",
                                                width: "24px",
                                                height: "24px",
                                                transform: tagsOpen
                                                    ? "rotate(180deg)"
                                                    : "rotate(0deg)",
                                                transformOrigin: "50% 50%",
                                            }}
                                        >
                                            <ArrowDownIcon />
                                        </div>
                                    </button>

                                    {tagsOpen && (
                                        <div className="navDropdown scheduleDropdown">
                                            <button
                                                className="navDropdownBtn"
                                                onClick={() => setTagsOpen(false)}
                                            >
                                                Solo
                                            </button>
                                            <button
                                                className="navDropdownBtn"
                                                onClick={() => setTagsOpen(false)}
                                            >
                                                Duo
                                            </button>
                                            <button
                                                className="navDropdownBtn"
                                                onClick={() => setTagsOpen(false)}
                                            >
                                                Scrap
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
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
                            )}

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
                                    onChange={(e) => setSearchTerm(e.target.value)}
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
                            <button className="resultPublish" onClick={() => setPopupOpen(true)}>
                                <PlusIcon />
                                <span>{isMobile ? "Publish" : "Publish a base"}</span>
                            </button>
                        </div>
                    </div>
                    <div className="resultsBaseContainer">
                        {loading
                            ? Array.from({ length: 8 }).map((_, idx) => (
                                  <Skeleton key={idx} className="resultBaseSkeleton" />
                              ))
                            : filteredBases.map((base, idx) => (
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
            </div>
            <Publish popupOpen={popupOpen} onClose={() => setPopupOpen(false)} />
        </>
    );
}

const bases = Array.from({ length: 32 }, () => ({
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

function Publish({ onClose, popupOpen }: { onClose: () => void; popupOpen: boolean }) {
    const [activeTags, setActiveTags] = useState<string[]>([]);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const [isFocused, setIsFocused] = useState(false);
    const [isFocused2, setIsFocused2] = useState(false);

    const searchInputRef = useRef<HTMLInputElement>(null);
    const searchInputRef2 = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const tags = ["Duo", "Solo", "Farm", "Scrap", "Gears", "Price: max", "Price: min"];

    const toggleTag = (tag: string) => {
        setActiveTags((prev) =>
            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
        );
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleImageClick = () => {
        fileInputRef.current?.click();
    };

    const handlePublish = async () => {
        const title = searchInputRef.current?.value.trim();
        const description = searchInputRef2.current?.value.trim();

        if (!title) {
            handleErrorToast("Enter a database title");
            return;
        }
        if (!description) {
            handleErrorToast("Enter a database description");
            return;
        }
        if (!selectedImage) {
            handleErrorToast("Add a database image");
            return;
        }
        if (activeTags.length === 0) {
            handleErrorToast("Add at least one database tag");
            return;
        }

        try {
            const isOk = Math.random() > 0.5;
            if (!isOk) throw new Error("Server error");

            handleSuccessToast("Database published successfully");

            if (searchInputRef.current) searchInputRef.current.value = "";
            if (searchInputRef2.current) searchInputRef2.current.value = "";
            setSelectedImage(null);
            setActiveTags([]);
            setIsFocused(false);
            setIsFocused2(false);
            onClose();
        } catch (err) {
            handleErrorToast("Failed to publish database. Please try again later.");
            console.error(err);
        }
    };

    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="publishPopup" onClick={(e) => e.stopPropagation()}>
                <button className="publishPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>

                <div className="publishAddImg" onClick={handleImageClick}>
                    {selectedImage ? (
                        <img
                            src={selectedImage}
                            alt="Preview"
                            className="publishPreviewImg"
                            style={{ width: "100px", height: "100px", objectFit: "cover" }}
                        />
                    ) : (
                        <>
                            <PhotoIcon />
                            <div className="publishAddImgContent">
                                <span className="publishAddImgContentHeader">Add a photo</span>
                                <span className="publishAddImgContentText">
                                    The maximum size is 5 MB
                                </span>
                            </div>
                        </>
                    )}
                    <input
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        ref={fileInputRef}
                        onChange={handleImageChange}
                    />
                </div>

                <div className="publishInputContainer">
                    <span>Title</span>
                    <div
                        className={`resultsSearch publishInput ${isFocused ? "focused" : ""}`}
                        onClick={() => searchInputRef.current?.focus()}
                    >
                        <input
                            ref={searchInputRef}
                            className="resultsSearchInput"
                            placeholder="Building name"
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
                            ✖
                        </button>
                    </div>
                </div>

                <div className="publishInputContainer">
                    <span>Description</span>
                    <div
                        className={`resultsSearch publishInput2 ${isFocused2 ? "focused" : ""}`}
                        onClick={() => searchInputRef2.current?.focus()}
                    >
                        <textarea
                            ref={searchInputRef2}
                            className="resultsSearchInput"
                            placeholder="Description of your building"
                            onFocus={() => setIsFocused2(true)}
                            onBlur={() => setIsFocused2(false)}
                            rows={1}
                            style={{ resize: "none", overflow: "hidden" }}
                            onInput={(e: React.FormEvent<HTMLTextAreaElement>) => {
                                const target = e.currentTarget;
                                target.style.height = "auto";
                                target.style.height = `${target.scrollHeight}px`;
                            }}
                        />
                        <button
                            className={`resultSearchClear ${isFocused2 ? "active" : ""}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                if (searchInputRef2.current) {
                                    searchInputRef2.current.value = "";
                                    searchInputRef2.current.blur();
                                    setIsFocused2(false);
                                }
                            }}
                        >
                            ✖
                        </button>
                    </div>
                </div>

                <div className="publishSelectTags">
                    <span>Select a tag</span>
                    <div className="baseTags publishTags">
                        {tags.map((tag, idx) => (
                            <div
                                key={idx}
                                onClick={() => toggleTag(tag)}
                                className={`publishTag ${
                                    activeTags.includes(tag) ? "publishTagActive" : ""
                                }`}
                            >
                                {tag}
                            </div>
                        ))}
                    </div>
                </div>

                <button className="resultPublish publishBtn" onClick={handlePublish}>
                    <span>Publish a base</span>
                </button>
            </div>
        </div>
    );
}
