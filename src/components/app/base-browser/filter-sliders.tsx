"use client";

import type { FilterSlidersProps } from "./../types";
import { SliderFilter } from "./slider-filter";

import { sliderConfigs } from "@/constants/filter-browser";

export function FilterSliders({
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
