import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { zustandStorage } from '@/shared/lib/storage';

export type ThemePreference = 'system' | 'light' | 'dark';

type PrefsState = {
  theme: ThemePreference;
  onboarded: boolean;
  pushAskedAt: number | null;
  notifyNearby: boolean;
  notifyStatus: boolean;
  setTheme: (theme: ThemePreference) => void;
  completeOnboarding: () => void;
  markPushAsked: () => void;
  setNotify: (patch: Partial<Pick<PrefsState, 'notifyNearby' | 'notifyStatus'>>) => void;
};

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      theme: 'system',
      onboarded: false,
      pushAskedAt: null,
      notifyNearby: true,
      notifyStatus: true,
      setTheme: (theme) => set({ theme }),
      completeOnboarding: () => set({ onboarded: true }),
      markPushAsked: () => set({ pushAskedAt: Date.now() }),
      setNotify: (patch) => set(patch),
    }),
    { name: 'prefs', storage: createJSONStorage(() => zustandStorage), partialize: ({ theme, onboarded, pushAskedAt, notifyNearby, notifyStatus }) => ({ theme, onboarded, pushAskedAt, notifyNearby, notifyStatus }) },
  ),
);
