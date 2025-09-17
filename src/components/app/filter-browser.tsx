"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import ArrowDownIcon from "~/arrowDown";
import SearchIcon from "~/search";

interface SliderFilterProps {
    id: string;
    name: string;
    imgSrc: string;
    maxLimit?: number;
    minGap?: number;
    openIds: string[];
    setOpenIds: React.Dispatch<React.SetStateAction<string[]>>;
    minValue: number;
    maxValue: number;
    setValues: (min: number, max: number) => void;
}

function SliderFilter({
    id,
    name,
    imgSrc,
    maxLimit = 99999,
    minGap = 12000,
    openIds,
    setOpenIds,
    minValue,
    maxValue,
    setValues,
}: SliderFilterProps) {
    const isOpen = openIds.includes(id);
    const sliderRef = useRef<HTMLDivElement | null>(null);
    const [sliderWidth, setSliderWidth] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const dragRef = useRef<{ active: "min" | "max" | null }>({ active: null });

    useEffect(() => {
        const updateWidth = () => {
            if (sliderRef.current) setSliderWidth(sliderRef.current.offsetWidth);
        };
        updateWidth();
        window.addEventListener("resize", updateWidth);
        return () => window.removeEventListener("resize", updateWidth);
    }, []);

    const formatNumber = (num: number) => num.toLocaleString("en-US").replace(/,/g, " ");

    const valueToPosition = (value: number) => (value / maxLimit) * sliderWidth;
    const positionToValue = (pos: number) => Math.round((pos / sliderWidth) * maxLimit);

    const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = parseInt(e.target.value.replace(/\s/g, ""));
        if (isNaN(value)) value = 0;
        if (value < 0) value = 0;
        if (value > maxValue - minGap) value = maxValue - minGap;
        setValues(value, maxValue);
    };

    const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = parseInt(e.target.value.replace(/\s/g, ""));
        if (isNaN(value)) value = maxLimit;
        if (value > maxLimit) value = maxLimit;
        if (value < minValue + minGap) value = minValue + minGap;
        setValues(minValue, value);
    };

    const handleMouseDown = (which: "min" | "max") => {
        dragRef.current = { active: which };
        setIsDragging(true); // начинаем drag
        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
    };

    const handleMouseMove = (e: globalThis.MouseEvent) => {
        if (!dragRef.current.active) return;
        const rect = sliderRef.current?.getBoundingClientRect();
        if (!rect) return;

        let pos = e.clientX - rect.left;
        if (pos < 0) pos = 0;
        if (pos > sliderWidth) pos = sliderWidth;

        const value = positionToValue(pos);

        if (dragRef.current.active === "min") {
            if (value > maxValue - minGap) return;
            setValues(value, maxValue);
        } else {
            if (value < minValue + minGap) return;
            setValues(minValue, value);
        }
    };

    const handleMouseUp = () => {
        dragRef.current.active = null;
        setTimeout(() => setIsDragging(false), 0);
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
    };

    const minPos = valueToPosition(minValue);
    const maxPos = valueToPosition(maxValue);

    return (
        <div
            className={`filterTags ${isOpen ? "filterTagsActive" : ""}`}
            onClick={() => {
                if (isDragging) return;
                setOpenIds((prev) =>
                    prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
                );
            }}
        >
            <div className="filterMaterialContentContainer">
                <div className="filterMaterialContent">
                    <div className="filterMaterial">
                        <Image
                            src={imgSrc}
                            width={32}
                            height={32}
                            alt={name}
                            className="filterImg"
                        />
                    </div>
                    <span className="filterName">{name}</span>
                </div>
                <div
                    style={{
                        transition: "0.3s",
                        width: "2rem",
                        height: "2rem",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transformOrigin: "50% 50%",
                    }}
                >
                    <ArrowDownIcon />
                </div>
            </div>

            <div
                className={`filterInputContainer ${isOpen ? "filterInputContainerActive" : ""}`}
                onClick={(e) => e.stopPropagation()}
            >
                <input
                    type="text"
                    value={formatNumber(minValue)}
                    onChange={handleMinChange}
                    className="filterInput"
                />
                <div className="filterDash"></div>
                <input
                    type="text"
                    value={formatNumber(maxValue)}
                    onChange={handleMaxChange}
                    className="filterInput"
                />
            </div>

            <div
                className={`filterInputMove ${isOpen ? "filterInputContainerActive" : ""}`}
                ref={sliderRef}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="filterInputMoveBase"></div>

                <div
                    className="filterInputMoveFill"
                    style={{
                        position: "absolute",
                        left: `${minPos}px`,
                        width: `${maxPos - minPos}px`,
                    }}
                />
                <div
                    className="filterInputMoveTouch"
                    style={{
                        position: "absolute",
                        left: `${minPos - 8}px`,
                        top: -2,
                    }}
                    onMouseDown={() => handleMouseDown("min")}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22">
                        <circle
                            cx="11"
                            cy="11"
                            r="9"
                            fill="#E85102"
                            stroke="#0C0808"
                            strokeWidth="4"
                        />
                    </svg>
                </div>

                <div
                    className="filterInputMoveTouch2"
                    style={{
                        position: "absolute",
                        left: `${maxPos - 16}px`,
                        top: -2,
                    }}
                    onMouseDown={() => handleMouseDown("max")}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22">
                        <circle
                            cx="11"
                            cy="11"
                            r="9"
                            fill="#E85102"
                            stroke="#0C0808"
                            strokeWidth="4"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
}

export default function FilterBrowser() {
    const [openIds, setOpenIds] = useState<string[]>([]);

    const toggle = (id: string) => {
        setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    };

    const [activeTags, setActiveTags] = useState<string[]>([]);
    const [isFocused, setIsFocused] = useState(false);

    const searchInputRef = useRef<HTMLInputElement>(null);

    const toggleTag = (tag: string) => {
        setActiveTags((prev) =>
            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
        );
    };
    const tags = ["Duo", "Solo", "Farm", "Scrap", "Gears", "Price: max", "Price: min"];
    const [sliders, setSliders] = useState({
        metal: { min: 0, max: 99999 },
        wood: { min: 0, max: 99999 },
        stones: { min: 0, max: 99999 },
        hq: { min: 0, max: 99999 },
    });

    return (
        <div className="filterBrowserContainer">
            <div
                className={`filterTags ${openIds.includes("tags") ? "filterTagsTagsActive" : ""}`}
                onClick={() => toggle("tags")}
            >
                <div className="filterMaterialContentContainer">
                    <div className="filterMaterialContent">
                        <span className="filterName">Tags</span>
                    </div>
                    <div
                        style={{
                            transition: "0.3s",
                            width: "2rem",
                            height: "2rem",
                            transform: openIds.includes("tags") ? "rotate(180deg)" : "rotate(0deg)",
                            transformOrigin: "50% 50%",
                        }}
                    >
                        <ArrowDownIcon />
                    </div>
                </div>
                <div
                    className={`filterTagsContent ${
                        openIds.includes("tags") ? "filterTagsContentActive" : ""
                    }`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div
                        className={`resultsSearch leaderboardSearch ${isFocused ? "focused" : ""}`}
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
                    <button
                        className="filterClear filterClearTags"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveTags([]);
                        }}
                    >
                        Reset tags
                    </button>
                </div>
            </div>
            <SliderFilter
                id="metal"
                name="Metal Fragments"
                imgSrc="/assets/img/materials/metal.png"
                openIds={openIds}
                setOpenIds={setOpenIds}
                minValue={sliders.metal.min}
                maxValue={sliders.metal.max}
                setValues={(min, max) => setSliders((prev) => ({ ...prev, metal: { min, max } }))}
            />
            <SliderFilter
                id="wood"
                name="Wood"
                imgSrc="/assets/img/materials/wood.png"
                openIds={openIds}
                setOpenIds={setOpenIds}
                minValue={sliders.wood.min}
                maxValue={sliders.wood.max}
                setValues={(min, max) => setSliders((prev) => ({ ...prev, wood: { min, max } }))}
            />
            <SliderFilter
                id="stones"
                name="Stones"
                imgSrc="/assets/img/materials/stones.png"
                openIds={openIds}
                setOpenIds={setOpenIds}
                minValue={sliders.stones.min}
                maxValue={sliders.stones.max}
                setValues={(min, max) => setSliders((prev) => ({ ...prev, stones: { min, max } }))}
            />
            <SliderFilter
                id="hq"
                name="High quality metal"
                imgSrc="/assets/img/materials/high-metal.png"
                openIds={openIds}
                setOpenIds={setOpenIds}
                minValue={sliders.hq.min}
                maxValue={sliders.hq.max}
                setValues={(min, max) => setSliders((prev) => ({ ...prev, hq: { min, max } }))}
            />
            <button
                className="filterClear"
                onClick={() => {
                    setActiveTags([]);
                    setSliders({
                        metal: { min: 0, max: 99999 },
                        wood: { min: 0, max: 99999 },
                        stones: { min: 0, max: 99999 },
                        hq: { min: 0, max: 99999 },
                    });
                }}
            >
                Clear All
            </button>
        </div>
    );
}
