import { useMemo, useRef } from "react";

type Selector<T> = (item: T) => string;

export function useSearch<T>(items: T[], searchTerm: string, selector: Selector<T>): T[] {
    const selectorRef = useRef<Selector<T>>(selector);
    selectorRef.current = selector;

    return useMemo(() => {
        const normalized = searchTerm.trim().toLowerCase();
        if (!normalized) return items;

        return items.filter((item) => selectorRef.current(item).toLowerCase().includes(normalized));
    }, [items, searchTerm]);
}
