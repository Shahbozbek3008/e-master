import type { GeoPoint } from '@e-master/api';
import * as Location from 'expo-location';
import { useCallback, useState } from 'react';
import { Alert, Linking } from 'react-native';
import { useTranslations } from 'use-intl';
import { isInsideCountry } from '@/entities/district';
import { toast } from '@/shared/ui';

export function useLocate() {
  const t = useTranslations();
  const [busy, setBusy] = useState(false);

  const locate = useCallback(async (): Promise<GeoPoint | null> => {
    setBusy(true);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        if (!permission.canAskAgain) {
          Alert.alert(t('app.location.denied'), t('app.location.deniedText'), [
            { text: t('common.cancel'), style: 'cancel' },
            { text: t('app.location.openSettings'), onPress: () => void Linking.openSettings() },
          ]);
        }
        return null;
      }
      const position = (await Location.getLastKnownPositionAsync({ maxAge: 60_000 })) ?? (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }));
      const point = { lat: position.coords.latitude, lng: position.coords.longitude };
      if (!isInsideCountry(point)) {
        toast(t('app.location.outside'));
        return null;
      }
      return point;
    } catch {
      toast(t('app.location.failed'));
      return null;
    } finally {
      setBusy(false);
    }
  }, [t]);

  return { locate, busy };
}
