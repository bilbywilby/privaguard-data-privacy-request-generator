import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Company, UserPrivacyDetails } from '@shared/types';
interface GeneratorState {
  step: number;
  selectedCompanies: Company[];
  userDetails: UserPrivacyDetails | null;
  setStep: (step: number) => void;
  toggleCompany: (company: Company) => void;
  setUserDetails: (details: UserPrivacyDetails) => void;
  reset: () => void;
}
export const useGeneratorStore = create<GeneratorState>()(
  persist(
    (set) => ({
      step: 1,
      selectedCompanies: [],
      userDetails: null,
      setStep: (step) => set({ step }),
      toggleCompany: (company) => set((state) => {
        const exists = state.selectedCompanies.find((c) => c.id === company.id);
        if (exists) {
          return { selectedCompanies: state.selectedCompanies.filter((c) => c.id !== company.id) };
        }
        return { selectedCompanies: [...state.selectedCompanies, company] };
      }),
      setUserDetails: (userDetails) => set({ userDetails }),
      reset: () => set({ step: 1, selectedCompanies: [], userDetails: null }),
    }),
    {
      name: 'privaguard-store',
      partialize: (state) => ({ 
        selectedCompanies: state.selectedCompanies,
        userDetails: state.userDetails 
      }),
    }
  )
);