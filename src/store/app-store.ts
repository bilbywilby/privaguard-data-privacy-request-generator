import { create } from 'zustand';
import { persist } from 'zustand/middleware';
interface AppState {
  searchQuery: string;
  difficultyFilter: string | null;
  methodFilter: string | null;
  requiresDocsFilter: boolean | null;
  verificationRequiredFilter: boolean | null;
  recentServiceIds: string[];
  setSearchQuery: (query: string) => void;
  setDifficultyFilter: (difficulty: string | null) => void;
  setMethodFilter: (method: string | null) => void;
  setRequiresDocsFilter: (val: boolean | null) => void;
  setVerificationRequiredFilter: (val: boolean | null) => void;
  addRecentService: (id: string) => void;
  clearHistory: () => void;
  resetFilters: () => void;
}
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      searchQuery: '',
      difficultyFilter: null,
      methodFilter: null,
      requiresDocsFilter: null,
      verificationRequiredFilter: null,
      recentServiceIds: [],
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setDifficultyFilter: (difficultyFilter) => set({ difficultyFilter }),
      setMethodFilter: (methodFilter) => set({ methodFilter }),
      setRequiresDocsFilter: (requiresDocsFilter) => set({ requiresDocsFilter }),
      setVerificationRequiredFilter: (verificationRequiredFilter) => set({ verificationRequiredFilter }),
      addRecentService: (id) => set((state) => {
        const filtered = state.recentServiceIds.filter(existing => existing !== id);
        return { recentServiceIds: [id, ...filtered].slice(0, 10) };
      }),
      clearHistory: () => set({ recentServiceIds: [] }),
      resetFilters: () => set({ 
        difficultyFilter: null, 
        methodFilter: null, 
        requiresDocsFilter: null, 
        verificationRequiredFilter: null,
        searchQuery: '' 
      }),
    }),
    {
      name: 'delete-finder-storage',
      partialize: (state) => ({
        recentServiceIds: state.recentServiceIds,
      }),
    }
  )
);