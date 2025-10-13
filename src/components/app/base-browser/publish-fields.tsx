"use client";

import {
    type FormEvent,
    forwardRef,
    memo,
    useCallback,
    useImperativeHandle,
    useRef,
    useState,
} from "react";

import SearchClearIcon from "~/searchClear";

export interface ClearableFieldHandle {
    focus: () => void;
    clear: () => void;
    getValue: () => string;
}

type ClearableInputProps = {
    placeholder: string;
};

const ClearableInputBase = forwardRef<ClearableFieldHandle, ClearableInputProps>(
    function ClearableInput({ placeholder }, ref) {
        const inputRef = useRef<HTMLInputElement>(null);
        const [focused, setFocused] = useState(false);

        const focus = useCallback(() => {
            inputRef.current?.focus();
        }, []);

        const clear = useCallback(() => {
            const element = inputRef.current;
            if (!element) return;

            element.value = "";
            element.blur();
            setFocused(false);
        }, []);

        const handleFocus = useCallback(() => setFocused(true), []);
        const handleBlur = useCallback(() => setFocused(false), []);

        useImperativeHandle(
            ref,
            () => ({
                focus,
                clear,
                getValue: () => inputRef.current?.value ?? "",
            }),
            [clear, focus],
        );

        return (
            <div
                className={`resultsSearch publishInput ${focused ? "focused" : ""}`}
                onClick={focus}
            >
                <input
                    ref={inputRef}
                    className="resultsSearchInput"
                    placeholder={placeholder}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                />
                <button
                    type="button"
                    className={`resultSearchClear ${focused ? "active" : ""}`}
                    onClick={(event) => {
                        event.stopPropagation();
                        clear();
                    }}
                >
                    <SearchClearIcon className={`resultSearchClear ${focused ? "active" : ""}`} />
                </button>
            </div>
        );
    },
);
ClearableInputBase.displayName = "ClearableInput";

export const ClearableInput = memo(ClearableInputBase);

type ClearableTextareaProps = {
    placeholder: string;
};

const ClearableTextareaBase = forwardRef<ClearableFieldHandle, ClearableTextareaProps>(
    function ClearableTextarea({ placeholder }, ref) {
        const textareaRef = useRef<HTMLTextAreaElement>(null);
        const [focused, setFocused] = useState(false);

        const focus = useCallback(() => {
            textareaRef.current?.focus();
        }, []);

        const clear = useCallback(() => {
            const element = textareaRef.current;
            if (!element) return;

            element.value = "";
            element.style.height = "auto";
            element.blur();
            setFocused(false);
        }, []);

        const handleInput = useCallback((event: FormEvent<HTMLTextAreaElement>) => {
            const target = event.currentTarget;
            target.style.height = "auto";
            target.style.height = `${target.scrollHeight}px`;
        }, []);

        const handleFocus = useCallback(() => setFocused(true), []);
        const handleBlur = useCallback(() => setFocused(false), []);

        useImperativeHandle(
            ref,
            () => ({
                focus,
                clear,
                getValue: () => textareaRef.current?.value ?? "",
            }),
            [clear, focus],
        );

        return (
            <div
                className={`resultsSearch publishInput2 ${focused ? "focused" : ""}`}
                onClick={focus}
            >
                <textarea
                    ref={textareaRef}
                    className="resultsSearchInput headerPopupTextarea"
                    placeholder={placeholder}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    rows={1}
                    onInput={handleInput}
                />
                <button
                    type="button"
                    className={`resultSearchClear ${focused ? "active" : ""}`}
                    onClick={(event) => {
                        event.stopPropagation();
                        clear();
                    }}
                >
                    <SearchClearIcon className={`resultSearchClear ${focused ? "active" : ""}`} />
                </button>
            </div>
        );
    },
);
ClearableTextareaBase.displayName = "ClearableTextarea";

export const ClearableTextarea = memo(ClearableTextareaBase);
