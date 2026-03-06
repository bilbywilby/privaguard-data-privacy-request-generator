import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Service, UserPrivacyDetails } from '@shared/types';
interface GeneratorState {
  step: number;
  selectedServices: Service[];
  userDetails: UserPrivacyDetails | null;
  setStep: (step: number) => void;
  toggleService: (service: Service) => void;
  setUserDetails: (details: UserPrivacyDetails) => void;
  reset: () => void;
}
export const useGeneratorStore = create<GeneratorState>()(
  persist(
    (set) => ({
      step: 1,
      selectedServices: [],
      userDetails: null,
      setStep: (step) => set({ step }),
      toggleService: (service) => set((state) => {
        const exists = state.selectedServices.find((s) => s.id === service.id);
        if (exists) {
          return { selectedServices: state.selectedServices.filter((s) => s.id !== service.id) };
        }
        return { selectedServices: [...state.selectedServices, service] };
      }),
      setUserDetails: (userDetails) => set({ userDetails }),
      reset: () => set({ step: 1, selectedServices: [], userDetails: null }),
    }),
    {
      name: 'delete-finder-generator',
      partialize: (state) => ({
        selectedServices: state.selectedServices,
        userDetails: state.userDetails
      }),
    }
  )
);