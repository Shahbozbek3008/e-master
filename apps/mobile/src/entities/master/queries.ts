import type { MasterDetail, MastersQuery } from '@e-master/api';
import { queryOptions, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { api, queryKeys, STALE } from '@/shared/api';

export function useMastersList(query: MastersQuery) {
  return useInfiniteQuery({
    queryKey: queryKeys.masters.list(query),
    queryFn: ({ pageParam }) => api().masters.list({ ...query, cursor: pageParam }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    staleTime: STALE.list,
  });
}

export const masterQuery = (id: string, viewerKey: string | null) =>
  queryOptions<MasterDetail | null>({
    queryKey: [...queryKeys.masters.detail(id), viewerKey],
    queryFn: () => api().masters.get(id),
    staleTime: STALE.detail,
  });

export function useMaster(id: string, viewerKey: string | null) {
  return useQuery(masterQuery(id, viewerKey));
}
