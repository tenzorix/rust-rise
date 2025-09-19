import { useMemo } from "react";

import type { TradeItemProps } from "../components/app/types";

type PriceItem = Pick<TradeItemProps, "price">;

const toNumber = (value: PriceItem["price"]): number => {
    if (typeof value === "number") return Number.isFinite(value) ? value : 0;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
};

export function useTotalPrice<T extends PriceItem>(items: T[]): number {
    return useMemo(() => items.reduce((sum, item) => sum + toNumber(item.price), 0), [items]);
}
