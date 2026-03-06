import { create } from 'zustand';
import { persist } from 'zustand/middleware';
interface AppState {
  searchQuery: string;
  difficultyFilter: string | null;
  methodFilter: string | null;
  recentServiceIds: string[];
  setSearchQuery: (query: string) => void;
  setDifficultyFilter: (difficulty: string | null) => void;
  setMethodFilter: (method: string | null) => void;
  addRecentService: (id: string) => void;
  clearHistory: () => void;
}
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      searchQuery: '',
      difficultyFilter: null,
      methodFilter: null,
      recentServiceIds: [],
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setDifficultyFilter: (difficultyFilter) => set({ difficultyFilter }),
      setMethodFilter: (methodFilter) => set({ methodFilter }),
      addRecentService: (id) => set((state) => {
        const filtered = state.recentServiceIds.filter(existing => existing !== id);
        return { recentServiceIds: [id, ...filtered].slice(0, 10) };
      }),
      clearHistory: () => set({ recentServiceIds: [] }),
    }),
    {
      name: 'delete-finder-storage',
      partialize: (state) => ({
        recentServiceIds: state.recentServiceIds,
      }),
    }
  )
);