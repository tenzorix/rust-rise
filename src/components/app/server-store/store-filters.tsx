import type { ServerStoreFilterBlockProps, ServerStoreFilterSelection } from "./../types";

import ArrowDownIcon from "~/arrowDown";
import CheckIcon from "~/check";
import SliderArrowIcon from "~/slider-arrow";

type StoreFiltersConfig = {
    categories: string[];
    sortOptions: string[];
    desktop: ServerStoreFilterSelection;
    mobile: {
        isFilterOpen: boolean;
        closeFilter: () => void;
        categories: ServerStoreFilterSelection;
        sort: ServerStoreFilterSelection;
    };
};

type StoreFiltersProps = {
    config: StoreFiltersConfig;
};

export default function StoreFilters({ config }: StoreFiltersProps) {
    const {
        categories,
        sortOptions,
        desktop,
        mobile: { isFilterOpen, closeFilter, categories: mobileCategories, sort },
    } = config;

    return (
        <>
            <div className="tradeFilterContainer">
                <h3 className="tradeFilter">Filter</h3>
                <FilterBlock title="Categories" options={categories} selection={desktop} />
            </div>

            {isFilterOpen && (
                <div className="serverStoreFilter">
                    <div className="serverStoreFilterInventoryInfo">
                        <button className="serverStoreBackBtn" onClick={closeFilter}>
                            <SliderArrowIcon className="serverStoreBackIcon" />
                        </button>
                        <h2 className="tradeInventoryInfoHeader serverStoreHeader">FILTER</h2>
                    </div>
                    <div className="tradeFilterContainer tradeFilterContainerMobile">
                        <FilterBlock
                            className="storeTagsActiveSortBy"
                            title="Sort By"
                            options={sortOptions}
                            selection={sort}
                        />
                        <FilterBlock
                            title="Categories"
                            options={categories}
                            selection={mobileCategories}
                        />
                    </div>
                </div>
            )}
        </>
    );
}

function FilterBlock({ className, title, options, selection }: ServerStoreFilterBlockProps) {
    const { isOpen, setIsOpen, selectedCategory, setSelectedCategory } = selection;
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
