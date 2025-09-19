import { useMemo } from "react";

import type { TradeItemProps } from "../components/app/types";

type FilterableItem = Pick<TradeItemProps, "name" | "price">;

const toNumber = (value: FilterableItem["price"]): number => {
    if (typeof value === "number") return Number.isFinite(value) ? value : 0;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
};

export function useFilteredItems<T extends FilterableItem>(
    items: T[],
    searchQuery: string,
    sortOrder: "asc" | "desc",
) {
    const normalizedQuery = searchQuery.toLowerCase();

    return useMemo(() => {
        return items
            .filter((item) => item.name.toLowerCase().includes(normalizedQuery))
            .sort((a, b) => {
                const priceA = toNumber(a.price);
                const priceB = toNumber(b.price);
                return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
            });
    }, [items, normalizedQuery, sortOrder]);
}
