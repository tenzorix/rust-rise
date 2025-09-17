import { create } from "zustand";

interface PreloaderState {
    isLoaded: boolean;
    setLoaded: (value: boolean) => void;
}

export const usePreloader = create<PreloaderState>((set) => ({
    isLoaded: true,
    setLoaded: (value) => set({ isLoaded: value }),
}));
