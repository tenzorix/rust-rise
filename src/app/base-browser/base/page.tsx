import BaseImgAndReviews from "@/components/app/base-img-and-reviews";
import BaseInfo from "@/components/app/base-info";
import BaseSimilar from "@/components/app/base-similar";

export default function BasePage() {
    return (
        <div className="basePage">
            <BaseInfo />
            <BaseImgAndReviews />
            <BaseSimilar />
        </div>
    );
}
