import Image from "next/image";
import Link from "next/link";

import DeleteIcon from "~/delete";
import FavoriteIcon from "~/favorite";

type Material = {
    src: string;
    amount: string;
};

type BaseProps = {
    href: string;
    imageSrc: string;
    materials: Material[];
    tags: string[];
    type: string;
    userPhoto: string;
    userName: string;
    timeAgo: string;
    isMy?: boolean;
};

export default function Base({
    href,
    imageSrc,
    materials,
    tags,
    type,
    userPhoto,
    userName,
    timeAgo,
    isMy = false,
}: BaseProps) {
    return (
        <Link href={href} className="baseContainer">
            <div className="baseUp">
                <Image src={imageSrc} width={350} height={350} alt="base" className="baseImg" />
                <div className="baseMaterials">
                    {materials.map((mat, idx) => (
                        <div className="baseMaterial" key={idx}>
                            <Image
                                src={mat.src}
                                width={32}
                                height={32}
                                alt="material"
                                className="baseMaterialImg"
                            />
                            <span>{mat.amount}</span>
                        </div>
                    ))}
                </div>

                {isMy ? (
                    <div className="resultsSettingsFavorite resultsSettingsFavoriteBase">
                        <DeleteIcon />
                    </div>
                ) : (
                    <div className="resultsSettingsFavorite resultsSettingsFavoriteBase">
                        <FavoriteIcon className={`favoriteIcon`} />
                    </div>
                )}
            </div>
            <div className="baseDown">
                <div className="baseTags">
                    {tags.map((tag, idx) => (
                        <div className="baseTag" key={idx}>
                            {tag}
                        </div>
                    ))}
                </div>
                <span className="baseType">{type}</span>
                <div className="baseUserInfo">
                    <div className="baseUser">
                        <div className="baseUserPhoto">
                            <Image src={userPhoto} width={32} height={32} alt="user" />
                        </div>
                        <span>{userName}</span>
                    </div>
                    <span className="baseTime">{timeAgo}</span>
                </div>
            </div>
        </Link>
    );
}
