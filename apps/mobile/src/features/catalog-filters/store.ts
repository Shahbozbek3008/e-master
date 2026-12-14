import { DEFAULT_JOB_SORT, type JobSort, type JobsQuery, type MastersQuery } from '@e-master/api';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { ALL, type CategoryValue } from '@/entities/category';
import { ALL_DISTRICTS, REGION } from '@/entities/district';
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
};

const BASE: CatalogFilters = { category: ALL, district: ALL_DISTRICTS };
const MASTERS: MastersFilters = { ...BASE, q: '' };
const JOBS: JobsFilters = { ...BASE, sort: DEFAULT_JOB_SORT };

export const useFilters = create<FiltersState>()(
  persist(
    (set) => ({
      masters: MASTERS,
      jobs: JOBS,
      setMasters: (patch) => set((state) => ({ masters: { ...state.masters, ...patch } })),
      setJobs: (patch) => set((state) => ({ jobs: { ...state.jobs, ...patch } })),
      resetMasters: () => set({ masters: MASTERS }),
      resetJobs: () => set((state) => ({ jobs: { ...JOBS, sort: state.jobs.sort } })),
    }),
    {
      name: 'filters',
      storage: createJSONStorage(() => zustandStorage),
      partialize: ({ masters, jobs }) => ({ masters: { ...masters, q: '' }, jobs }),
    },
  ),
);

const base = ({ category, district }: CatalogFilters) => ({
  region: REGION,
  category: category === ALL ? undefined : category,
  district: district === ALL_DISTRICTS ? undefined : district,
});

export const toMastersQuery = (filters: MastersFilters, q: string): MastersQuery => ({ ...base(filters), q: q.trim() || undefined });

export const toJobsQuery = (filters: JobsFilters): JobsQuery => ({ ...base(filters), sort: filters.sort });

export const isFiltered = ({ category, district }: CatalogFilters) => category !== ALL || district !== ALL_DISTRICTS;
