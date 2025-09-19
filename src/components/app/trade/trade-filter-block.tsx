"use client";

import type { TradeFilterBlockProps } from "./../types";

import ArrowDownIcon from "~/arrowDown";
import CheckIcon from "~/check";

export function FilterBlock({
    className,
    title,
    options,
    isOpen,
    setIsOpen,
    selectedCategory,
    setSelectedCategory,
}: TradeFilterBlockProps) {
    return (
        <div
            className={`filterTags tradeTags ${isOpen ? `filterTagsActive storeTagsActive ${className}` : ""}`}
            onClick={() => setIsOpen((p) => !p)}
        >
            <div className="filterMaterialContentContainer tradeMaterialContentContainer">
                <div className="filterMaterialContent">
                    <span className="filterName">{title}</span>
                </div>
                <div
                    style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                    className="baseIconSize"
                >
                    <ArrowDownIcon />
                </div>
            </div>
            <div className={`filterInputContainer ${isOpen ? "filterInputContainerActive" : ""}`}>
                <div className="tradeFilterCheckboxContainer">
                    {options.map((cat) => (
                        <label
                            key={cat}
                            className={`tradeFilterCheckbox ${
                                selectedCategory === cat ? "active" : ""
                            }`}
                        >
                            <input
                                type="radio"
                                name={title.toLowerCase()}
                                checked={selectedCategory === cat}
                                onChange={() => setSelectedCategory(cat)}
                                className="tradeFilterCheckboxInput"
                            />
                            <span className="tradeFilterCheckboxCustom storeFilterCheckboxCustom">
                                <CheckIcon />
                            </span>
                            <span className="tradeFilterCheckboxText">{cat}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}
