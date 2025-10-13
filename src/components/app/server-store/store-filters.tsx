import type { Dispatch, SetStateAction } from "react";

import type { ServerStoreFilterBlockProps } from "./../types";

import ArrowDownIcon from "~/arrowDown";
import CheckIcon from "~/check";
import SliderArrowIcon from "~/slider-arrow";

type StoreFiltersProps = {
    categories: string[];
    sortOptions: string[];
    isCategoriesOpenDesktop: boolean;
    setIsCategoriesOpenDesktop: Dispatch<SetStateAction<boolean>>;
    selectedCategoryDesktop: string | null;
    setSelectedCategoryDesktop: Dispatch<SetStateAction<string | null>>;
    isMobileFilterOpen: boolean;
    onCloseMobileFilter: () => void;
    isSortByOpen: boolean;
    setIsSortByOpen: Dispatch<SetStateAction<boolean>>;
    selectedSortBy: string | null;
    setSelectedSortBy: Dispatch<SetStateAction<string | null>>;
    isCategoriesOpenMobile: boolean;
    setIsCategoriesOpenMobile: Dispatch<SetStateAction<boolean>>;
    selectedCategoryMobile: string | null;
    setSelectedCategoryMobile: Dispatch<SetStateAction<string | null>>;
};

export default function StoreFilters({
    categories,
    sortOptions,
    isCategoriesOpenDesktop,
    setIsCategoriesOpenDesktop,
    selectedCategoryDesktop,
    setSelectedCategoryDesktop,
    isMobileFilterOpen,
    onCloseMobileFilter,
    isSortByOpen,
    setIsSortByOpen,
    selectedSortBy,
    setSelectedSortBy,
    isCategoriesOpenMobile,
    setIsCategoriesOpenMobile,
    selectedCategoryMobile,
    setSelectedCategoryMobile,
}: StoreFiltersProps) {
    return (
        <>
            <div className="tradeFilterContainer">
                <h3 className="tradeFilter">Filter</h3>
                <FilterBlock
                    title="Categories"
                    options={categories}
                    isOpen={isCategoriesOpenDesktop}
                    setIsOpen={setIsCategoriesOpenDesktop}
                    selectedCategory={selectedCategoryDesktop}
                    setSelectedCategory={setSelectedCategoryDesktop}
                />
            </div>

            {isMobileFilterOpen && (
                <div className="serverStoreFilter">
                    <div className="serverStoreFilterInventoryInfo">
                        <button className="serverStoreBackBtn" onClick={onCloseMobileFilter}>
                            <SliderArrowIcon className="serverStoreBackIcon" />
                        </button>
                        <h2 className="tradeInventoryInfoHeader serverStoreHeader">FILTER</h2>
                    </div>
                    <div className="tradeFilterContainer tradeFilterContainerMobile">
                        <FilterBlock
                            // TODO: очень много пропсов, необходимо оптимизировать
                            className="storeTagsActiveSortBy"
                            title="Sort By"
                            options={sortOptions}
                            isOpen={isSortByOpen}
                            setIsOpen={setIsSortByOpen}
                            selectedCategory={selectedSortBy}
                            setSelectedCategory={setSelectedSortBy}
                        />
                        <FilterBlock
                            // TODO: очень много пропсов, необходимо оптимизировать
                            title="Categories"
                            options={categories}
                            isOpen={isCategoriesOpenMobile}
                            setIsOpen={setIsCategoriesOpenMobile}
                            selectedCategory={selectedCategoryMobile}
                            setSelectedCategory={setSelectedCategoryMobile}
                        />
                    </div>
                </div>
            )}
        </>
    );
}

function FilterBlock({
    className,
    title,
    options,
    isOpen,
    setIsOpen,
    selectedCategory,
    setSelectedCategory,
}: ServerStoreFilterBlockProps) {
    const containerClassNames = [
        "filterTags",
        "tradeTags",
        isOpen ? "filterTagsActive storeTagsActive" : "",
        isOpen && className ? className : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={containerClassNames} onClick={() => setIsOpen((prev) => !prev)}>
            <div className="filterMaterialContentContainer tradeMaterialContentContainer">
                <div className="filterMaterialContent">
                    <span className="filterName">{title}</span>
                </div>
                <div
                    style={{
                        transition: "0.3s",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transformOrigin: "50% 50%",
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
                                name={`filter-${title.replace(/\s+/g, "-").toLowerCase()}`}
                                checked={selectedCategory === cat}
                                onChange={(e) => {
                                    e.stopPropagation();
                                    setSelectedCategory(cat);
                                }}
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
