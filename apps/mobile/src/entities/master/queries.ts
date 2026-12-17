import type { MasterDetail, MastersQuery, ReviewsPage } from '@e-master/api';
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

/** Reviews depend on the viewer (their own is marked), so the key carries the viewer like the detail does. */
export function useMasterReviews(id: string, viewerKey: string | null) {
  return useInfiniteQuery({
    queryKey: [...queryKeys.masters.reviews(id), viewerKey],
    queryFn: ({ pageParam }): Promise<ReviewsPage> => api().masters.reviews(id, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (page) => page.nextCursor ?? undefined,
    staleTime: STALE.list,
  });
}

export function useMaster(id: string, viewerKey: string | null) {
  return useQuery(masterQuery(id, viewerKey));
}
