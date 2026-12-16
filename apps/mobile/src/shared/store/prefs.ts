import { zustandStorage } from "@/shared/lib/storage";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@e-master/i18n";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ThemePreference = "system" | "light" | "dark";

interface PrefsState {
  theme: ThemePreference;
  locale: Locale;
  onboarded: boolean;
  pushAskedAt: number | null;
  notifyNearby: boolean;
  notifyStatus: boolean;
  setTheme: (theme: ThemePreference) => void;
  setLocale: (locale: Locale) => void;
  completeOnboarding: () => void;
  markPushAsked: () => void;
  setNotify: (
    patch: Partial<Pick<PrefsState, "notifyNearby" | "notifyStatus">>,
  ) => void;
}

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      theme: "system",
      locale: DEFAULT_LOCALE,
      onboarded: false,
      pushAskedAt: null,
      notifyNearby: true,
      notifyStatus: true,
      setTheme: (theme) => set({ theme }),
      setLocale: (locale) => set({ locale }),
      completeOnboarding: () => set({ onboarded: true }),
      markPushAsked: () => set({ pushAskedAt: Date.now() }),
      setNotify: (patch) => set(patch),
    }),
    {
      name: "prefs",
      version: 1,
      migrate: (persisted) => {
        const state = persisted as Partial<PrefsState>;
        return {
          ...state,
          locale: isLocale(state.locale) ? state.locale : DEFAULT_LOCALE,
        } as PrefsState;
      },
      storage: createJSONStorage(() => zustandStorage),
      partialize: ({
        theme,
        locale,
        onboarded,
        pushAskedAt,
        notifyNearby,
        notifyStatus,
      }) => ({
        theme,
        locale,
        onboarded,
        pushAskedAt,
        notifyNearby,
        notifyStatus,
      }),
    },
  ),
);
