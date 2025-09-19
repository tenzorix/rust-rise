import type { ServerStoreItemProps } from "./../types";
import Image from "next/image";

import ItemBack from "~/itemBack";

export default function ServerRank({
    imageSrc,
    price,
    name,
    color = "#00BC72",
    onClick,
}: ServerStoreItemProps) {
    return (
        <div className="storeItem storeRank" onClick={onClick}>
            <ItemBack color={color} className="storeRankBack" />
            <Image src={imageSrc} width={1000} height={1000} className="storeRankImg" alt={name} />
            <div className="inventoryItemInfo">
                <span className="storeRankName">{name}</span>
                <div className="storeItemPriceContainer">
                    <div className="storeItemPriceIconContainer">
                        <Image
                            src={"/assets/img/gems/gemBack.png"}
                            width={200}
                            height={200}
                            alt="gem"
                            className="storeItemPriceIconBack"
                        />
                        <Image
                            src={"/assets/img/gems/gem-1.png"}
                            width={200}
                            height={200}
                            alt="gem"
                            className="storeItemPriceIcon"
                        />
                    </div>
                    <span className="storeItemPrice">{price}</span>
                </div>
            </div>
        </div>
    );
}
