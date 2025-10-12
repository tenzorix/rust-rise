import CreditsShop from "@/components/app/server-store/credits-shop";
import styles from "@/components/app/server-store/server-store.module.scss";

export default function CreditsShopPage() {
    return (
        <div className={styles.creditsShopPage}>
            <CreditsShop />
        </div>
    );
}
