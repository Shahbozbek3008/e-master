import { router } from 'expo-router';
import { useCallback } from 'react';
import { create } from 'zustand';
import { useSession } from './store';

export type AuthIntent = 'reveal-phone' | 'reveal-address' | 'create-job' | 'report' | 'review' | 'sign-in';

type PendingIntent = { intent: AuthIntent; run?: () => void };

type IntentState = { pending: PendingIntent | null; set: (pending: PendingIntent | null) => void };

export const useAuthIntent = create<IntentState>((set) => ({ pending: null, set: (pending) => set({ pending }) }));

export function useRequireAuth() {
  return useCallback((intent: AuthIntent, run?: () => void) => {
    if (useSession.getState().status === 'authed') {
      run?.();
      return;
    }
    useAuthIntent.getState().set({ intent, run });
    router.push('/auth/phone');
  }, []);
}

export function takePendingIntent() {
  const { pending, set } = useAuthIntent.getState();
  set(null);
  return pending;
}
