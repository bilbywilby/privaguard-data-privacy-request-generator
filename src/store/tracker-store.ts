import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TrackedRequest, RequestStatus } from '@shared/types';
interface TrackerState {
  requests: TrackedRequest[];
  addRequest: (request: Omit<TrackedRequest, 'id' | 'sentAt' | 'status'>) => void;
  updateStatus: (id: string, status: RequestStatus) => void;
  deleteRequest: (id: string) => void;
  clearRequests: () => void;
}
export const useTrackerStore = create<TrackerState>()(
  persist(
    (set) => ({
      requests: [],
      addRequest: (data) => set((state) => ({
        requests: [
          ...state.requests,
          {
            ...data,
            id: crypto.randomUUID(),
            sentAt: new Date().toISOString(),
            status: 'sent',
          }
        ]
      })),
      updateStatus: (id, status) => set((state) => ({
        requests: state.requests.map((r) => r.id === id ? { ...r, status } : r)
      })),
      deleteRequest: (id) => set((state) => ({
        requests: state.requests.filter((r) => r.id !== id)
      })),
      clearRequests: () => set({ requests: [] }),
    }),
    {
      name: 'delete-finder-tracker',
    }
  )
);
// Primitive Selectors only
export const useTrackedRequests = () => useTrackerStore((s) => s.requests);
export const useAddTrackedRequest = () => useTrackerStore((s) => s.addRequest);
export const useUpdateTrackedStatus = () => useTrackerStore((s) => s.updateStatus);
export const useDeleteTrackedRequest = () => useTrackerStore((s) => s.deleteRequest);
export const useClearTrackedRequests = () => useTrackerStore((s) => s.clearRequests);