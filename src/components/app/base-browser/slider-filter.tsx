"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { FilterBrowserSliderFilterProps } from "./../types";
import Image from "next/image";

import { useResize } from "@/hooks/useResize";

import { formatNumberWithSpaces } from "@/utils/number";

import ArrowDownIcon from "~/arrowDown";

export function SliderFilter({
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
                    {/* TODO: вынести SVG в файл */}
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
                    {/* TODO: вынести SVG в файл */}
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
