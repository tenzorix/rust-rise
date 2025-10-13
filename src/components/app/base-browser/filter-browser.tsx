"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type {
    FilterBrowserSliderFilterProps,
    FilterSliderState,
    FilterSlidersProps,
    FilterTagsProps,
} from "./../types";
import Image from "next/image";

import { useResize } from "@/hooks/useResize";

import { formatNumberWithSpaces } from "@/utils/number";

import { sliderConfigs } from "@/constants/filter-browser";
import type { SliderConfigId } from "@/constants/filter-browser";

import ArrowDownIcon from "~/arrowDown";
import SearchIcon from "~/search";
import SearchClearIcon from "~/searchClear";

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
}: FilterBrowserSliderFilterProps) {
    const isOpen = openIds.includes(id);
    const sliderRef = useRef<HTMLDivElement | null>(null);
    const [sliderWidth, setSliderWidth] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const dragRef = useRef<{ active: "min" | "max" | null }>({ active: null });
    const { windowWidth } = useResize();

    const updateSliderWidth = useCallback(() => {
        const rect = sliderRef.current?.getBoundingClientRect();
        if (!rect) return;
        setSliderWidth(rect.width);
    }, []);

    useEffect(() => {
        updateSliderWidth();
    }, [updateSliderWidth, windowWidth, isOpen]);

    const valueToPosition = (value: number) => (value / maxLimit) * sliderWidth;
    const positionToValue = (pos: number) => {
        if (!sliderWidth) return 0;
        return Math.round((pos / sliderWidth) * maxLimit);
    };

    const handleMinChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        let value = parseInt(event.target.value.replace(/\s/g, ""), 10);
        if (Number.isNaN(value)) value = 0;
        if (value < 0) value = 0;
        if (value > maxValue - minGap) value = maxValue - minGap;
        setValues(value, maxValue);
    };

    const handleMaxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        let value = parseInt(event.target.value.replace(/\s/g, ""), 10);
        if (Number.isNaN(value)) value = maxLimit;
        if (value > maxLimit) value = maxLimit;
        if (value < minValue + minGap) value = minValue + minGap;
        setValues(minValue, value);
    };

    const handleMouseDown = (which: "min" | "max") => {
        dragRef.current = { active: which };
        setIsDragging(true);
        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
    };

    const handleMouseMove = (event: MouseEvent) => {
        if (!dragRef.current.active) return;
        const rect = sliderRef.current?.getBoundingClientRect();
        if (!rect) return;

        let pos = event.clientX - rect.left;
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
                    prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id],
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
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                    className="filterMaterialArrow"
                >
                    <ArrowDownIcon />
                </div>
            </div>

            <div
                className={`filterInputContainer ${isOpen ? "filterInputContainerActive" : ""}`}
                onClick={(event) => event.stopPropagation()}
            >
                <input
                    type="text"
                    value={formatNumberWithSpaces(minValue)}
                    onChange={handleMinChange}
                    className="filterInput"
                />
                <div className="filterDash"></div>
                <input
                    type="text"
                    value={formatNumberWithSpaces(maxValue)}
                    onChange={handleMaxChange}
                    className="filterInput"
                />
            </div>

            <div
                className={`filterInputMove ${isOpen ? "filterInputContainerActive" : ""}`}
                ref={sliderRef}
                onClick={(event) => event.stopPropagation()}
            >
                <div className="filterInputMoveBase"></div>

                <div
                    className="filterInputMoveFill"
                    style={{
                        left: `${minPos}px`,
                        width: `${maxPos - minPos}px`,
                    }}
                />
                <div
                    className="filterInputMoveTouch"
                    style={{
                        left: `${minPos - 8}px`,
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
                        left: `${maxPos - 16}px`,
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

const initializeSliders = (): FilterSliderState =>
    sliderConfigs.reduce(
        (acc, { id }) => ({
            ...acc,
            [id]: { min: 0, max: 99999 },
        }),
        {} as FilterSliderState,
    );

function FilterTags({
    isOpen,
    onToggle,
    tags,
    activeTags,
    onToggleTag,
    onResetTags,
}: FilterTagsProps) {
    const [isFocused, setIsFocused] = useState(false);
    const searchInputRef = useRef<HTMLInputElement>(null);

    return (
        <div className={`filterTags ${isOpen ? "filterTagsTagsActive" : ""}`} onClick={onToggle}>
            <div className="filterMaterialContentContainer">
                <div className="filterMaterialContent">
                    <span className="filterName">Tags</span>
                </div>
                <div
                    style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                    className="filterMaterialArrow"
                >
                    <ArrowDownIcon />
                </div>
            </div>
            <div
                className={`filterTagsContent ${isOpen ? "filterTagsContentActive" : ""}`}
                onClick={(event) => event.stopPropagation()}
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
                        onClick={(event) => {
                            event.stopPropagation();
                            if (searchInputRef.current) {
                                searchInputRef.current.value = "";
                                searchInputRef.current.blur();
                                setIsFocused(false);
                            }
                        }}
                    >
                        <SearchClearIcon
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        />
                    </button>
                </div>
                <div className="baseTags publishTags">
                    {tags.map((tag) => (
                        <div
                            key={tag}
                            onClick={() => onToggleTag(tag)}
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
                    onClick={(event) => {
                        event.stopPropagation();
                        onResetTags();
                    }}
                >
                    Reset tags
                </button>
            </div>
        </div>
    );
}

function FilterSliders({
    sliders,
    openIds,
    setOpenIds,
    onSliderChange,
    onReset,
}: FilterSlidersProps) {
    return (
        <>
            {sliderConfigs.map(({ id, name, imgSrc }) => {
                const sliderRange = sliders[id];

                return (
                    <SliderFilter
                        key={id}
                        id={id}
                        name={name}
                        imgSrc={imgSrc}
                        openIds={openIds}
                        setOpenIds={setOpenIds}
                        minValue={sliderRange.min}
                        maxValue={sliderRange.max}
                        setValues={(min, max) => onSliderChange(id, min, max)}
                    />
                );
            })}
            <button className="filterClear" onClick={onReset}>
                Clear All
            </button>
        </>
    );
}

export default function FilterBrowser() {
    const [openIds, setOpenIds] = useState<string[]>([]);
    const [activeTags, setActiveTags] = useState<string[]>([]);
    const [sliders, setSliders] = useState(() => initializeSliders());

    const tags = ["Duo", "Solo", "Farm", "Scrap", "Gears", "Price: max", "Price: min"];
    const isTagsOpen = openIds.includes("tags");

    const toggleSection = (id: string) => {
        setOpenIds((prev) =>
            prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id],
        );
    };

    const toggleTag = (tag: string) => {
        setActiveTags((prev) =>
            prev.includes(tag) ? prev.filter((value) => value !== tag) : [...prev, tag],
        );
    };

    const handleSliderChange = (id: SliderConfigId, min: number, max: number) => {
        setSliders((prev) => ({ ...prev, [id]: { min, max } }));
    };

    const resetFilters = () => {
        setActiveTags([]);
        setSliders(initializeSliders());
    };

    return (
        <div className="filterBrowserContainer">
            <FilterTags
                isOpen={isTagsOpen}
                onToggle={() => toggleSection("tags")}
                tags={tags}
                activeTags={activeTags}
                onToggleTag={toggleTag}
                onResetTags={() => setActiveTags([])}
            />
            <FilterSliders
                sliders={sliders}
                openIds={openIds}
                setOpenIds={setOpenIds}
                onSliderChange={handleSliderChange}
                onReset={resetFilters}
            />
        </div>
    );
}

// TODO: много строк кода, нужно оптимизировать
