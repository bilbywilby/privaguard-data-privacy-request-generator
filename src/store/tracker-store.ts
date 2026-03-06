import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TrackedRequest, RequestStatus } from '@shared/types';
interface TrackerState {
  requests: TrackedRequest[];
  addRequest: (request: Omit<TrackedRequest, 'id' | 'sentAt' | 'status'>) => void;
  updateStatus: (id: string, status: RequestStatus) => void;
  deleteRequest: (id: string) => void;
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
    }),
    {
      name: 'delete-finder-tracker',
    }
  )
);
// Primitive Selectors
export const useTrackedRequests = () => useTrackerStore((s) => s.requests);