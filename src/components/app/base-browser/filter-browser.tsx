"use client";

import { useState } from "react";

import type { FilterSliderState } from "./../types";
import { FilterSliders } from "./filter-sliders";
import { FilterTags } from "./filter-tags";

import { sliderConfigs } from "@/constants/filter-browser";
import type { SliderConfigId } from "@/constants/filter-browser";

const initializeSliders = (): FilterSliderState =>
    sliderConfigs.reduce(
        (acc, { id }) => ({
            ...acc,
            [id]: { min: 0, max: 99999 },
        }),
        {} as FilterSliderState,
    );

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
