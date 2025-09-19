"use client";

import type { BaseProps } from "./../types";
import Image from "next/image";
import Link from "next/link";

import DeleteIcon from "~/delete";
import FavoriteIcon from "~/favorite";

export default function Base({
    href,
    imageSrc,
    materials,
    tags,
    name,
    userPhoto,
    userName,
    timeAgo,
    isMy = false,
    onDelete,
    isFavorite = false,
    onFavoriteToggle,
}: BaseProps) {
    return (
        <Link href={href} className="baseContainer">
            <div className="baseUp">
                <Image src={imageSrc} width={350} height={350} alt="base" className="baseImg" />
                <div className="baseMaterials">
                    {materials.map((mat) => (
                        <div className="baseMaterial" key={`${mat.src}-${mat.amount}`}>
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
                    <button
                        className="resultsSettingsFavorite resultsSettingsFavoriteBase"
                        onClick={(e) => {
                            e.preventDefault();
                            onDelete?.();
                        }}
                    >
                        <DeleteIcon />
                    </button>
                ) : (
                    <button
                        className="resultsSettingsFavorite resultsSettingsFavoriteBase"
                        onClick={(e) => {
                            e.preventDefault();
                            onFavoriteToggle?.();
                        }}
                    >
                        <FavoriteIcon className={`favoriteIcon ${isFavorite ? "active" : ""}`} />
                    </button>
                )}
            </div>
            <div className="baseDown">
                <div className="baseTags">
                    {tags.map((tag) => (
                        <div className="baseTag" key={tag}>
                            {tag}
                        </div>
                    ))}
                </div>
                <span className="baseType">{name}</span>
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
