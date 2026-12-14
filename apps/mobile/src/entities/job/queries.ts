import type { JobDetail, JobsQuery } from '@e-master/api';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { api, queryKeys, STALE } from '@/shared/api';

export function useJobsList(query: JobsQuery, viewerKey: string | null) {
  return useInfiniteQuery({
    queryKey: [...queryKeys.jobs.list(query), viewerKey],
    queryFn: ({ pageParam }) => api().jobs.list({ ...query, cursor: pageParam }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    staleTime: STALE.list,
  });
}

export function useJob(id: string, viewerKey: string | null) {
  return useQuery<JobDetail | null>({
    queryKey: [...queryKeys.jobs.detail(id), viewerKey],
    queryFn: () => api().jobs.get(id),
    staleTime: STALE.detail,
  });
}

export function useMyJobs(enabled: boolean) {
  return useQuery({ queryKey: queryKeys.jobs.mine, queryFn: () => api().jobs.mine(), enabled, staleTime: STALE.list });
}
