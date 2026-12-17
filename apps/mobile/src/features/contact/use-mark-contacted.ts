import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { useSession } from '@/entities/session';
import { api, queryKeys } from '@/shared/api';

/**
 * Records that the viewer called or wrote to a master from the app. That contact is what lets a client review
 * the master, so the profile is refetched to pick up the new review access. Fire-and-forget: the call itself
 * must never wait on or fail because of it.
 */
export function useMarkContacted() {
  const queryClient = useQueryClient();
  return useCallback(
    (masterId: string) => {
      if (useSession.getState().status !== 'authed') return;
      api()
        .masters.contacted(masterId)
        .then(() => queryClient.invalidateQueries({ queryKey: queryKeys.masters.detail(masterId) }))
        .catch(() => undefined);
    },
    [queryClient],
  );
}
