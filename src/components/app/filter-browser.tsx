"use client";

import { useState } from "react";

import Image from "next/image";

import ArrowDownIcon from "~/arrowDown";

export default function FilterBrowser() {
    const [isMetalOpen, setIsMetalOpen] = useState(false);

    return (
        <div className="filterBrowserContainer">
            <div className="filterTagsFirst">
                <span className="filterName">Tags</span>
                <ArrowDownIcon />
            </div>
            <div
                className={`filterTags ${isMetalOpen ? "filterTagsActive" : ""}`}
                onClick={() => setIsMetalOpen((prev) => !prev)}
            >
                <div className="filterMaterialContentContainer">
                    <div className="filterMaterialContent">
                        <div className="filterMaterial">
                            <Image
                                src={"/assets/img/materials/metal.png"}
                                width={32}
                                height={32}
                                alt="metal"
                            />
                        </div>
                        <span className="filterName">Metal Fragments</span>
                    </div>
                    <ArrowDownIcon />
                </div>
                <div className="filterInputContainer">
                    <input type="number" value={0} className="filterInput" />
                    <div className="filterDash"></div>
                    <input type="number" value={99999} className="filterInput" />
                </div>
            </div>
        </div>
    );
}
