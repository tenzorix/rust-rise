import { useMemo } from "react";

import type { ServerStoreItemProps } from "../components/app/types";

type UseStoreFilterParams = {
    items: ServerStoreItemProps[];
    ranks: ServerStoreItemProps[];
    searchQuery: string;
    sortOrder: "asc" | "desc";
};

export function useStoreFilter({ items, ranks, searchQuery, sortOrder }: UseStoreFilterParams) {
    const priceToNumber = (value: string | number) => {
        if (typeof value === "number") return value;
        const parsed = Number(value);
        return Number.isNaN(parsed) ? 0 : parsed;
    };

    const normalizedQuery = searchQuery.toLowerCase();

    const filteredItems = useMemo(() => {
        return items
            .filter((item) => item.name.toLowerCase().includes(normalizedQuery))
            .sort((a, b) => {
                const priceA = priceToNumber(a.price);
                const priceB = priceToNumber(b.price);
                return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
            });
    }, [items, normalizedQuery, sortOrder]);

    const filteredRanks = useMemo(() => {
        return ranks
            .filter((item) => item.name.toLowerCase().includes(normalizedQuery))
            .sort((a, b) => {
                const priceA = priceToNumber(a.price);
                const priceB = priceToNumber(b.price);
                return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
            });
    }, [ranks, normalizedQuery, sortOrder]);

    return { filteredItems, filteredRanks };
}
