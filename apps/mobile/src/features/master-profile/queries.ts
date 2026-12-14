import type { MyMasterProfile } from '@e-master/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, isApiError, queryKeys } from '@/shared/api';

export function useMyProfile(enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.profile,
    queryFn: async (): Promise<MyMasterProfile | null> => {
      try {
        return await api().profile.get();
      } catch (error) {
        if (isApiError(error) && error.status === 404) return null;
        throw error;
      }
    },
    enabled,
  });
}

export function useToggleBusy() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (busy: boolean) => api().profile.setBusy(busy),
    onMutate: async (busy) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.profile });
      const previous = queryClient.getQueryData<MyMasterProfile | null>(queryKeys.profile);
      if (previous) queryClient.setQueryData(queryKeys.profile, { ...previous, busy });
      return { previous };
    },
    onError: (_, __, context) => queryClient.setQueryData(queryKeys.profile, context?.previous ?? null),
    onSuccess: (profile) => queryClient.setQueryData(queryKeys.profile, profile),
    onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.masters.all }),
  });
}
