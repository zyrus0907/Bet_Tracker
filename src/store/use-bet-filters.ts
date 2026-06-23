import { create } from "zustand";

interface BetFiltersState {
  league: string | null;
  market: string | null;
  status: string | null;
  setFilter: (key: "league" | "market" | "status", value: string | null) => void;
  reset: () => void;
}

export const useBetFilters = create<BetFiltersState>((set) => ({
  league: null,
  market: null,
  status: null,
  setFilter: (key, value) => set({ [key]: value } as Partial<BetFiltersState>),
  reset: () => set({ league: null, market: null, status: null }),
}));
