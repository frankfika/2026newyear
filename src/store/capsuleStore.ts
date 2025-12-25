import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Capsule, CapsuleType, Message } from '@/types';

interface CapsuleStore extends AppState {
  setStep: (step: AppState['step']) => void;
  setCapsuleType: (type: CapsuleType) => void;
  addMessage: (message: Message) => void;
  setCurrentCapsule: (capsule: Capsule | null) => void;
  addCapsule: (capsule: Capsule) => void;
  updateCapsule: (id: string, updates: Partial<Capsule>) => void;
  setTotalCapsules: (count: number) => void;
  reset: () => void;
  resetChat: () => void;
}

const initialState: AppState = {
  step: 'home',
  capsuleType: null,
  messages: [],
  currentCapsule: null,
  capsules: [],
  totalCapsules: 88888,
};

export const useCapsuleStore = create<CapsuleStore>()(
  persist(
    (set) => ({
      ...initialState,

      setStep: (step) => set({ step }),

      setCapsuleType: (capsuleType) => set({ capsuleType }),

      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),

      setCurrentCapsule: (currentCapsule) => set({ currentCapsule }),

      addCapsule: (capsule) =>
        set((state) => ({
          capsules: [...state.capsules, capsule],
          totalCapsules: state.totalCapsules + 1,
        })),

      updateCapsule: (id, updates) =>
        set((state) => ({
          capsules: state.capsules.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
          currentCapsule:
            state.currentCapsule?.id === id
              ? { ...state.currentCapsule, ...updates }
              : state.currentCapsule,
        })),

      setTotalCapsules: (totalCapsules) => set({ totalCapsules }),

      reset: () => set(initialState),

      resetChat: () =>
        set({
          messages: [],
          currentCapsule: null,
          capsuleType: null,
          step: 'home',
        }),
    }),
    {
      name: '2026-capsule-storage',
      partialize: (state) => ({
        capsules: state.capsules,
        totalCapsules: state.totalCapsules,
      }),
    }
  )
);
