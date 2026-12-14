import * as Notifications from 'expo-notifications';
import { useCallback, useEffect, useState } from 'react';
import { AppState, Linking } from 'react-native';

export type PushStatus = 'unknown' | 'granted' | 'denied' | 'undetermined';

const toStatus = (permission: Notifications.NotificationPermissionsStatus): PushStatus =>
  permission.granted ? 'granted' : permission.canAskAgain ? 'undetermined' : 'denied';

export function usePushPermission() {
  const [status, setStatus] = useState<PushStatus>('unknown');

  const refresh = useCallback(() => {
    Notifications.getPermissionsAsync()
      .then((permission) => setStatus(toStatus(permission)))
      .catch(() => setStatus('denied'));
  }, []);

  useEffect(() => {
    refresh();
    const subscription = AppState.addEventListener('change', (state) => state === 'active' && refresh());
    return () => subscription.remove();
  }, [refresh]);

  const request = useCallback(async () => {
    if (status === 'denied') {
      await Linking.openSettings();
      return false;
    }
    const permission = await Notifications.requestPermissionsAsync();
    setStatus(toStatus(permission));
    return permission.granted;
  }, [status]);

  return { status, request };
}
