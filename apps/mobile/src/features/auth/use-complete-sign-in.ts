import type { SessionUser } from '@e-master/api';
import { useQueryClient } from '@tanstack/react-query';
import { router, useNavigation } from 'expo-router';
import { useCallback } from 'react';
import { useTranslations } from 'use-intl';
import { takePendingIntent, useSession } from '@/entities/session';
import { haptics } from '@/shared/lib/haptics';
import { usePrefs } from '@/shared/store/prefs';
import { toast } from '@/shared/ui';

export function useCloseAuth() {
  const navigation = useNavigation();
  return useCallback(() => {
    const parent = navigation.getParent();
    if (parent?.canGoBack()) parent.goBack();
    else router.replace('/masters');
  }, [navigation]);
}

export function useFinishAuth() {
  const t = useTranslations('auth');
  const close = useCloseAuth();
  return useCallback(
    (welcome: SessionUser | null) => {
      const pending = takePendingIntent();
      close();
      if (welcome) toast(welcome.role === 'MASTER' ? t('welcomeMaster') : t('welcomeUser'));
      if (welcome?.role === 'MASTER') router.navigate('/account');
      else pending?.run?.();
    },
    [close, t],
  );
}

export function useCompleteSignIn() {
  const signIn = useSession((state) => state.signIn);
  const finish = useFinishAuth();
  const queryClient = useQueryClient();
  return useCallback(
    async (token: string, user: SessionUser, isNew: boolean) => {
      await signIn(token, user);
      haptics.success();
      void queryClient.invalidateQueries();
      if (isNew && usePrefs.getState().pushAskedAt === null) {
        router.replace('/auth/push');
        return;
      }
      finish(isNew ? user : null);
    },
    [finish, queryClient, signIn],
  );
}
