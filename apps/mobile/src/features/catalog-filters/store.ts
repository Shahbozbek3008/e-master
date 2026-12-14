import { DEFAULT_JOB_SORT, isDistrictIn, type JobSort, type JobsQuery, type MastersQuery, type RegionSlug } from '@e-master/api';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { ALL, type CategoryValue } from '@/entities/category';
import { ALL_DISTRICTS } from '@/entities/district';
import { zustandStorage } from '@/shared/lib/storage';

type CatalogFilters = { category: CategoryValue; district: string };

type MastersFilters = CatalogFilters & { q: string };

type JobsFilters = CatalogFilters & { sort: JobSort };

type FiltersState = {
  masters: MastersFilters;
  jobs: JobsFilters;
  setMasters: (patch: Partial<MastersFilters>) => void;
  setJobs: (patch: Partial<JobsFilters>) => void;
  resetMasters: () => void;
  resetJobs: () => void;
  followLocation: (district: string) => void;
};

const MASTERS: MastersFilters = { category: ALL, district: ALL_DISTRICTS, q: '' };
const JOBS: JobsFilters = { category: ALL, district: ALL_DISTRICTS, sort: DEFAULT_JOB_SORT };

export const useFilters = create<FiltersState>()(
  persist(
    (set) => ({
      masters: MASTERS,
      jobs: JOBS,
      setMasters: (patch) => set((state) => ({ masters: { ...state.masters, ...patch } })),
      setJobs: (patch) => set((state) => ({ jobs: { ...state.jobs, ...patch } })),
      resetMasters: () => set({ masters: MASTERS }),
      resetJobs: () => set((state) => ({ jobs: { ...JOBS, sort: state.jobs.sort } })),
      followLocation: (district) => set((state) => ({ masters: { ...state.masters, district }, jobs: { ...state.jobs, district } })),
    }),
    {
      name: 'filters',
      storage: createJSONStorage(() => zustandStorage),
      partialize: ({ masters, jobs }) => ({ masters: { ...masters, q: '' }, jobs }),
    },
  ),
);

export const activeDistrict = (region: RegionSlug, district: string) => (isDistrictIn(region, district) ? district : ALL_DISTRICTS);

const base = ({ category, district }: CatalogFilters, region: RegionSlug) => {
  const active = activeDistrict(region, district);
  return { region, category: category === ALL ? undefined : category, district: active === ALL_DISTRICTS ? undefined : active };
};

export const toMastersQuery = (filters: MastersFilters, q: string, region: RegionSlug): MastersQuery => ({ ...base(filters, region), q: q.trim() || undefined });

export const toJobsQuery = (filters: JobsFilters, region: RegionSlug): JobsQuery => ({ ...base(filters, region), sort: filters.sort });

export const isFiltered = ({ category, district }: CatalogFilters, region: RegionSlug) => category !== ALL || activeDistrict(region, district) !== ALL_DISTRICTS;
