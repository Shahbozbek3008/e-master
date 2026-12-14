import type { GeoPoint } from '@e-master/api';
import { useCallback } from 'react';
import { Linking } from 'react-native';
import { useTranslations } from 'use-intl';
import { isIOS } from '@/shared/theme';
import { useActionSheet, type ActionOption } from '@/shared/ui';

const YANDEX = 'yandexnavi://';

const targets = (point: GeoPoint) => {
  const at = `${point.lat},${point.lng}`;
  return {
    apple: `maps://?daddr=${at}&dirflg=d`,
    google: `https://www.google.com/maps/dir/?api=1&destination=${at}&travelmode=driving`,
    yandex: `${YANDEX}build_route_on_map?lat_to=${point.lat}&lon_to=${point.lng}`,
  };
};

export function useDirections() {
  const t = useTranslations('app.directions');
  const showActions = useActionSheet();

  return useCallback(
    async (point: GeoPoint) => {
      const urls = targets(point);
      const hasYandex = await Linking.canOpenURL(YANDEX).catch(() => false);
      const open = (url: string) => () => void Linking.openURL(url).catch(() => undefined);
      const options: ActionOption[] = [
        ...(isIOS ? [{ label: t('apple'), onPress: open(urls.apple) }] : []),
        { label: t('google'), onPress: open(urls.google) },
        ...(hasYandex ? [{ label: t('yandex'), onPress: open(urls.yandex) }] : []),
      ];
      showActions({ title: t('title'), options });
    },
    [showActions, t],
  );
}
