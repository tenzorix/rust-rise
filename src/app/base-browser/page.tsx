import FilterBrowser from "@/components/app/base-browser/filter-browser";
import ResultsBrowser from "@/components/app/base-browser/results-browser";

export default function BaseBrowser() {
    return (
        <div className="baseBrowserContainer">
            <FilterBrowser />
            <ResultsBrowser />
        </div>
    );
}
