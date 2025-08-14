"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import ArrowDownIcon from "~/arrowDown";

interface SliderFilterProps {
    name: string;
    imgSrc: string;
    maxLimit?: number;
    minGap?: number;
}

function SliderFilter({ name, imgSrc, maxLimit = 99999, minGap = 12000 }: SliderFilterProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [minValue, setMinValue] = useState(0);
    const [maxValue, setMaxValue] = useState(maxLimit);
    const sliderRef = useRef<HTMLDivElement | null>(null);
    const [sliderWidth, setSliderWidth] = useState(0);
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
        setMinValue(value);
    };

    const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = parseInt(e.target.value.replace(/\s/g, ""));
        if (isNaN(value)) value = maxLimit;
        if (value > maxLimit) value = maxLimit;
        if (value < minValue + minGap) value = minValue + minGap;
        setMaxValue(value);
    };

    const handleMouseDown = (which: "min" | "max", e: React.MouseEvent<HTMLDivElement>) => {
        dragRef.current = { active: which };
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
            setMinValue(value);
        } else {
            if (value < minValue + minGap) return;
            setMaxValue(value);
        }
    };

    const handleMouseUp = () => {
        dragRef.current.active = null;
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
    };

    const minPos = valueToPosition(minValue);
    const maxPos = valueToPosition(maxValue);

    return (
        <div className={`filterTags ${isOpen ? "filterTagsActive" : ""}`}>
            <div className="filterMaterialContentContainer" onClick={() => setIsOpen((p) => !p)}>
                <div className="filterMaterialContent">
                    <div className="filterMaterial">
                        <Image src={imgSrc} width={32} height={32} alt={name} />
                    </div>
                    <span className="filterName">{name}</span>
                </div>
                <div
                    style={{
                        transition: "0.3s",
                        width: "24px",
                        height: "24px",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transformOrigin: "50% 50%",
                    }}
                >
                    <ArrowDownIcon />
                </div>
            </div>

            <div className={`filterInputContainer ${isOpen ? "filterInputContainerActive" : ""}`}>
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
            >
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
                        left: `${minPos - 3}px`,
                        top: 0,
                        cursor: "pointer",
                    }}
                    onMouseDown={(e) => handleMouseDown("min", e)}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="22"
                        height="22"
                        viewBox="0 0 22 22"
                        fill="none"
                    >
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
                        top: 0,
                        cursor: "pointer",
                    }}
                    onMouseDown={(e) => handleMouseDown("max", e)}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="22"
                        height="22"
                        viewBox="0 0 22 22"
                        fill="none"
                    >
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
    return (
        <div className="filterBrowserContainer">
            <div className="filterTagsFirst">
                <span className="filterName">Tags</span>
                <ArrowDownIcon />
            </div>
            <SliderFilter name="Metal Fragments" imgSrc="/assets/img/materials/metal.png" />
            <SliderFilter name="Wood" imgSrc="/assets/img/materials/wood.png" />
            <SliderFilter name="Stones" imgSrc="/assets/img/materials/stones.png" />
            <SliderFilter name="High quality metal" imgSrc="/assets/img/materials/high-metal.png" />
            <button className="filterClear">Clear All</button>
        </div>
    );
}
