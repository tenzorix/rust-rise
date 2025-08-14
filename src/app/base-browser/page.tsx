import FilterBrowser from "@/components/app/filter-browser";
import ResultsBrowser from "@/components/app/results-browser";

export default function BaseBrowser() {
    return (
        <div className="baseBrowserContainer">
            <FilterBrowser />
            <ResultsBrowser />
        </div>
    );
}
