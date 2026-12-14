import { ALL_DISTRICTS, DEFAULT_REGION, isDistrictIn, isRegion, type RegionSlug } from '@e-master/api';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { zustandStorage } from '@/shared/lib/storage';

type LocationState = {
  region: RegionSlug;
  district: string;
  setLocation: (region: RegionSlug, district: string) => void;
};

const valid = (region: unknown, district: unknown) => {
  const slug = typeof region === 'string' && isRegion(region) ? region : DEFAULT_REGION;
  return { region: slug, district: typeof district === 'string' && isDistrictIn(slug, district) ? district : ALL_DISTRICTS };
};

export const useLocation = create<LocationState>()(
  persist(
    (set) => ({
      region: DEFAULT_REGION,
      district: ALL_DISTRICTS,
      setLocation: (region, district) => set(valid(region, district)),
    }),
    {
      name: 'location',
      storage: createJSONStorage(() => zustandStorage),
      partialize: ({ region, district }) => ({ region, district }),
      merge: (persisted, current) => {
        const state = persisted as Partial<LocationState> | undefined;
        return { ...current, ...valid(state?.region, state?.district) };
      },
    },
  ),
);

export const useRegion = () => useLocation((state) => state.region);
