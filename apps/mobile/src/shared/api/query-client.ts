import NetInfo from '@react-native-community/netinfo';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { focusManager, onlineManager, QueryClient } from '@tanstack/react-query';
import { AppState, Platform } from 'react-native';
import { storage } from '@/shared/lib/storage';
import { isClientError } from './errors';

const MINUTE = 60_000;
const MAX_RETRIES = 2;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: MINUTE,
      gcTime: 24 * 60 * MINUTE,
      retry: (count, error) => !isClientError(error) && count < MAX_RETRIES,
    },
    mutations: { retry: false },
  },
});

export const STALE = { list: MINUTE, detail: 5 * MINUTE } as const;

export const queryPersister = createSyncStoragePersister({
  key: 'query-cache',
  storage: {
    getItem: (key) => storage.getString(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
    removeItem: (key) => {
      storage.remove(key);
    },
  },
});

export function bindQueryLifecycle() {
  onlineManager.setEventListener((setOnline) => NetInfo.addEventListener((state) => setOnline(state.isConnected !== false)));
  const subscription = AppState.addEventListener('change', (status) => {
    if (Platform.OS !== 'web') focusManager.setFocused(status === 'active');
  });
  return () => subscription.remove();
}
