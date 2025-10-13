"use client";

import { type ChangeEvent, memo, useCallback, useMemo, useRef, useState } from "react";

import type { PublishModalProps } from "./../types";
import { type ClearableFieldHandle, ClearableInput, ClearableTextarea } from "./publish-fields";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import CloseIcon from "~/close";
import PhotoIcon from "~/photo";

const tags = ["Duo", "Solo", "Farm", "Scrap", "Gears", "Price: max", "Price: min"];

function PublishModal({ popupOpen, onClose }: PublishModalProps) {
    const [activeTags, setActiveTags] = useState<string[]>([]);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const titleFieldRef = useRef<ClearableFieldHandle>(null);
    const descriptionFieldRef = useRef<ClearableFieldHandle>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const activeTagSet = useMemo(() => new Set(activeTags), [activeTags]);

    const toggleTag = useCallback((tag: string) => {
        setActiveTags((prev) =>
            prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
        );
    }, []);

    const handleImageChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setSelectedImage(reader.result as string);
        };
        reader.readAsDataURL(file);
    }, []);

    const handlePublish = async () => {
        const title = titleFieldRef.current?.getValue().trim();
        const description = descriptionFieldRef.current?.getValue().trim();

        if (!title) {
            handleErrorToast("Enter a database title");
            return;
        }

        if (!description) {
            handleErrorToast("Enter a database description");
            return;
        }

        if (!selectedImage) {
            handleErrorToast("Add a database image");
            return;
        }

        if (activeTags.length === 0) {
            handleErrorToast("Add at least one database tag");
            return;
        }

        try {
            const isOk = Math.random() > 0.5;
            if (!isOk) throw new Error("Server error");

            handleSuccessToast("Database published successfully");

            titleFieldRef.current?.clear();
            descriptionFieldRef.current?.clear();
            setSelectedImage(null);
            setActiveTags([]);
            if (fileInputRef.current) fileInputRef.current.value = "";
            onClose();
        } catch {
            handleErrorToast("Failed to publish database. Please try again later.");
        }
    };

    return (
        <div
            className={`popupContainer ${popupOpen ? "popupContainerActive" : ""}`}
            onClick={onClose}
        >
            <div className="publishPopup" onClick={(event) => event.stopPropagation()}>
                <button className="publishPopupClose" onClick={onClose}>
                    <CloseIcon />
                </button>

                <div className="publishAddImg" onClick={() => fileInputRef.current?.click()}>
                    {selectedImage ? (
                        <img src={selectedImage} alt="Preview" className="publishPreviewImg" />
                    ) : (
                        <>
                            <PhotoIcon />
                            <div className="publishAddImgContent">
                                <span className="publishAddImgContentHeader">Add a photo</span>
                                <span className="publishAddImgContentText">
                                    The maximum size is 5 MB
                                </span>
                            </div>
                        </>
                    )}
                    <input
                        type="file"
                        accept="image/*"
                        className="headerInputHide"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                    />
                </div>

                <div className="publishInputContainer">
                    <span>Title</span>
                    <ClearableInput ref={titleFieldRef} placeholder="Building name" />
                </div>

                <div className="publishInputContainer">
                    <span>Description</span>
                    <ClearableTextarea
                        ref={descriptionFieldRef}
                        placeholder="Description of your building"
                    />
                </div>

                <div className="publishSelectTags">
                    <span>Select a tag</span>
                    <div className="baseTags publishTags">
                        {tags.map((tag) => (
                            <div
                                key={tag}
                                onClick={() => toggleTag(tag)}
                                className={`publishTag ${
                                    activeTagSet.has(tag) ? "publishTagActive" : ""
                                }`}
                            >
                                {tag}
                            </div>
                        ))}
                    </div>
                </div>

                <button className="resultPublish publishBtn" onClick={handlePublish}>
                    <span>Publish a base</span>
                </button>
            </div>
        </div>
    );
}

export default memo(PublishModal);
