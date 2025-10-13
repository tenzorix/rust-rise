"use client";

import { type ChangeEvent, type FormEvent, useRef, useState } from "react";

import type { PublishModalProps } from "./../types";

import { handleErrorToast, handleSuccessToast } from "@/utils/toasts";

import CloseIcon from "~/close";
import PhotoIcon from "~/photo";
import SearchClearIcon from "~/searchClear";

const tags = ["Duo", "Solo", "Farm", "Scrap", "Gears", "Price: max", "Price: min"];

export default function PublishModal({ popupOpen, onClose }: PublishModalProps) {
    const [activeTags, setActiveTags] = useState<string[]>([]);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [isFocused2, setIsFocused2] = useState(false);

    const titleInputRef = useRef<HTMLInputElement>(null);
    const descriptionInputRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const toggleTag = (tag: string) => {
        setActiveTags((prev) =>
            prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
        );
    };

    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setSelectedImage(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handlePublish = async () => {
        const title = titleInputRef.current?.value.trim();
        const description = descriptionInputRef.current?.value.trim();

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

            if (titleInputRef.current) titleInputRef.current.value = "";
            if (descriptionInputRef.current) descriptionInputRef.current.value = "";
            setSelectedImage(null);
            setActiveTags([]);
            setIsFocused(false);
            setIsFocused2(false);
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
                    <div
                        className={`resultsSearch publishInput ${isFocused ? "focused" : ""}`}
                        onClick={() => titleInputRef.current?.focus()}
                    >
                        <input
                            ref={titleInputRef}
                            className="resultsSearchInput"
                            placeholder="Building name"
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                        />
                        <button
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                            onClick={(event) => {
                                event.stopPropagation();
                                if (titleInputRef.current) {
                                    titleInputRef.current.value = "";
                                    titleInputRef.current.blur();
                                }
                                setIsFocused(false);
                            }}
                        >
                            <SearchClearIcon
                                className={`resultSearchClear ${isFocused ? "active" : ""}`}
                            />
                        </button>
                    </div>
                </div>

                <div className="publishInputContainer">
                    <span>Description</span>
                    <div
                        className={`resultsSearch publishInput2 ${isFocused2 ? "focused" : ""}`}
                        onClick={() => descriptionInputRef.current?.focus()}
                    >
                        <textarea
                            ref={descriptionInputRef}
                            className="resultsSearchInput headerPopupTextarea"
                            placeholder="Description of your building"
                            onFocus={() => setIsFocused2(true)}
                            onBlur={() => setIsFocused2(false)}
                            rows={1}
                            onInput={(event: FormEvent<HTMLTextAreaElement>) => {
                                const target = event.currentTarget;
                                target.style.height = "auto";
                                target.style.height = `${target.scrollHeight}px`;
                            }}
                        />
                        <button
                            className={`resultSearchClear ${isFocused2 ? "active" : ""}`}
                            onClick={(event) => {
                                event.stopPropagation();
                                if (descriptionInputRef.current) {
                                    descriptionInputRef.current.value = "";
                                    descriptionInputRef.current.blur();
                                }
                                setIsFocused2(false);
                            }}
                        >
                            <SearchClearIcon
                                className={`resultSearchClear ${isFocused2 ? "active" : ""}`}
                            />
                        </button>
                    </div>
                </div>

                <div className="publishSelectTags">
                    <span>Select a tag</span>
                    <div className="baseTags publishTags">
                        {tags.map((tag) => (
                            <div
                                key={tag}
                                onClick={() => toggleTag(tag)}
                                className={`publishTag ${
                                    activeTags.includes(tag) ? "publishTagActive" : ""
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

// TODO: много строк кода, нужно оптимизировать
