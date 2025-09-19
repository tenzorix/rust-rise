import type { ServerStoreItemProps } from "./../types";
import Image from "next/image";

import ItemBack from "~/itemBack";

export default function ServerItem({
    imageSrc,
    price,
    name,
    color = "#00BC72",
    onClick,
}: ServerStoreItemProps) {
    return (
        <div className="storeItem" onClick={onClick}>
            <ItemBack color={color} />
            <Image src={imageSrc} width={200} height={200} className="storeItemImg" alt={name} />
            <div className="inventoryItemInfo">
                <span className="storeItemName">{name}</span>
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
