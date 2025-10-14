import { useCallback, useMemo, useRef, useState } from "react";

import { Skeleton } from "../skeleton";
import type { RatingStarButtonProps, ReviewItem, ReviewsSectionProps } from "../types";
import Image from "next/image";

import SearchClearIcon from "~/searchClear";
import SendIcon from "~/send";
import StarIcon from "~/star";

const SKELETON_PLACEHOLDERS = 3;
const MAX_RATING = 5;

export function ReviewsSection({ reviews, loading, title = "REVIEWS" }: ReviewsSectionProps) {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [isFocused, setIsFocused] = useState(false);

    const searchInputRef = useRef<HTMLInputElement>(null);

    const handleHoverUpdate = useCallback((value: number) => setHoverRating(value), []);
    const handleHoverReset = useCallback(() => setHoverRating(0), []);

    const handleSetRating = useCallback((value: number) => {
        setRating(value);
        setHoverRating(value);
    }, []);

    const handleArrowNavigation = useCallback(
        (value: number, direction: "next" | "prev") => {
            const newValue =
                direction === "next" ? Math.min(MAX_RATING, value + 1) : Math.max(1, value - 1);
            handleSetRating(newValue);
            return newValue;
        },
        [handleSetRating],
    );

    const commonStarHandlers = useMemo(
        () => ({
            onSelect: handleSetRating,
            onHoverUpdate: handleHoverUpdate,
            onHoverReset: handleHoverReset,
            onNavigate: handleArrowNavigation,
        }),
        [handleSetRating, handleHoverUpdate, handleHoverReset, handleArrowNavigation],
    );

    return (
        <div className="baseReviewsContainer">
            <div className="baseReviews">
                <h3 className="baseReviewsHeader">
                    {title} <span className="reviewsCount">(12)</span>
                </h3>

                {loading
                    ? Array.from({ length: SKELETON_PLACEHOLDERS }).map((_, index) => (
                          <Skeleton key={index} className="baseReviewSkeleton" />
                      ))
                    : reviews.map((review, index) => (
                          <Review key={`${review.userName}-${index}`} {...review} />
                      ))}
            </div>

            <div className="baseReviewsInput">
                <div
                    className={`resultsSearch reviewInput ${isFocused ? "focused" : ""}`}
                    onClick={() => searchInputRef.current?.focus()}
                >
                    <input
                        ref={searchInputRef}
                        className="resultsSearchInput"
                        placeholder="Write a review"
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                    />
                    <button
                        className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        onClick={(event) => {
                            event.stopPropagation();
                            if (searchInputRef.current) {
                                searchInputRef.current.value = "";
                                searchInputRef.current.blur();
                                setIsFocused(false);
                            }
                        }}
                        type="button"
                        aria-label="Clear review input"
                    >
                        <SearchClearIcon
                            className={`resultSearchClear ${isFocused ? "active" : ""}`}
                        />
                    </button>
                </div>

                <div className="baseReviewStars" role="radiogroup" aria-label="Rate base">
                    {Array.from({ length: MAX_RATING }, (_, index) => {
                        const starIndex = index + 1;
                        const isFilled = starIndex <= (hoverRating || rating);

                        return (
                            <RatingStarButton
                                key={starIndex}
                                starIndex={starIndex}
                                isFilled={isFilled}
                                isSelected={rating === starIndex}
                                {...commonStarHandlers}
                            />
                        );
                    })}
                </div>

                <button
                    className="baseReviewsSend"
                    type="button"
                    aria-label="Send review"
                    onClick={() => {
                        // eslint-disable-next-line no-console
                        console.log("Отправка отзыва:", {
                            rating,
                            text: searchInputRef.current?.value,
                        });
                    }}
                >
                    <SendIcon />
                </button>
            </div>
        </div>
    );
}

function RatingStarButton({
    starIndex,
    isFilled,
    isSelected,
    onSelect,
    onHoverUpdate,
    onHoverReset,
    onNavigate,
}: RatingStarButtonProps) {
    return (
        <button
            type="button"
            onMouseEnter={() => onHoverUpdate(starIndex)}
            onMouseLeave={onHoverReset}
            onFocus={() => onHoverUpdate(starIndex)}
            onBlur={onHoverReset}
            onClick={() => onSelect(starIndex)}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(starIndex);
                }

                if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                    event.preventDefault();
                    const updatedValue = onNavigate(starIndex, "next");
                    const nextButton = event.currentTarget.nextElementSibling;
                    if (nextButton instanceof HTMLButtonElement) {
                        nextButton.focus();
                    }
                    onHoverUpdate(updatedValue);
                }

                if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                    event.preventDefault();
                    const updatedValue = onNavigate(starIndex, "prev");
                    const previousButton = event.currentTarget.previousElementSibling;
                    if (previousButton instanceof HTMLButtonElement) {
                        previousButton.focus();
                    }
                    onHoverUpdate(updatedValue);
                }
            }}
            aria-label={`Rate ${starIndex} ${starIndex === 1 ? "star" : "stars"}`}
            aria-checked={isSelected}
            role="radio"
            style={{
                cursor: "pointer",
                background: "none",
                border: "none",
                padding: 0,
            }}
        >
            <StarIcon filled={isFilled} />
        </button>
    );
}

function StarsRating({ rating }: { rating: number }) {
    return (
        <div className="baseReviewStars">
            {Array.from({ length: MAX_RATING }, (_, index) => (
                <StarIcon key={index} filled={index < rating} />
            ))}
        </div>
    );
}

function Review({ userName, userPhoto, rating, text }: ReviewItem) {
    return (
        <div className="baseReview">
            <div className="baseReviewInfo">
                <div className="baseUser">
                    <div className="baseUserPhoto">
                        <Image
                            src={userPhoto}
                            width={32}
                            height={32}
                            alt={userName}
                            onError={(event) => {
                                // eslint-disable-next-line no-console
                                console.error("Avatar loading error", event);
                            }}
                        />
                    </div>
                    <span>{userName}</span>
                </div>
                <StarsRating rating={rating} />
            </div>
            <p className="baseReviewText">{text}</p>
        </div>
    );
}
