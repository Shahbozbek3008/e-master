import { useMutation } from '@tanstack/react-query';
import { useTranslations } from 'use-intl';
import { api, isApiError, useErrorMessage } from '@/shared/api';
import { haptics } from '@/shared/lib/haptics';
import { toast } from '@/shared/ui';
import { useAuthFlow } from './flow-store';
import { requestGoogleIdToken } from './google-id-token';
import { useCompleteSignIn } from './use-complete-sign-in';

export function useGoogleSignIn() {
  const t = useTranslations('errors');
  const errorMessage = useErrorMessage();
  const complete = useCompleteSignIn();
  const setGoogle = useAuthFlow((state) => state.setGoogle);

  return useMutation({
    mutationFn: async () => {
      const idToken = await requestGoogleIdToken();
      return idToken ? api().auth.google({ idToken }) : null;
    },
    onSuccess: async (result) => {
      if (!result) return;
      if (result.ticket === null) {
        await complete(result.token, result.user, false);
        return;
      }
      haptics.selection();
      setGoogle(result.ticket, result.email);
    },
    onError: (failure) => {
      haptics.error();
      toast(isApiError(failure) ? errorMessage(failure) : t('INVALID_TOKEN'));
    },
  });
}
