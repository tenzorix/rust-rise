import { create } from "zustand";

export interface ItemType {
    id: string;
    imageSrc: string;
    price: string | number;
    name: string;
    color?: string;
}

interface TradeState {
    selected: {
        my: ItemType[];
        rise: ItemType[];
    };
    addSelected: (side: "my" | "rise", gift: ItemType) => void;
    removeSelected: (side: "my" | "rise", id: string) => void;
    clearSelected: (side: "my" | "rise") => void;
    clearAll: () => void;
}

export const useTradeStore = create<TradeState>((set) => ({
    selected: {
        my: [] as ItemType[],
        rise: [] as ItemType[],
    },

    addSelected: (side, gift) =>
        set((state) => ({
            selected: {
                ...state.selected,
                [side]: [...state.selected[side], gift],
            },
        })),

    removeSelected: (side, id) =>
        set((state) => ({
            selected: {
                ...state.selected,
                [side]: state.selected[side].filter((item) => item.id !== id),
            },
        })),

    clearSelected: (side) =>
        set((state) => ({
            selected: {
                ...state.selected,
                [side]: [],
            },
        })),

    clearAll: () =>
        set(() => ({
            selected: { my: [], rise: [] },
        })),
}));
