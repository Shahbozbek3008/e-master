import { MapPinOff } from 'lucide-react-native';
import { type ComponentProps, type Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { type Region } from 'react-native-maps';
import { useTranslations } from 'use-intl';
import { env } from '@/shared/config/env';
import { space, useColors, useTheme } from '@/shared/theme';
import { Text } from './text';

const KM_PER_DEGREE = 111;

export const regionAround = (point: { lat: number; lng: number }, km: number): Region => ({
  latitude: point.lat,
  longitude: point.lng,
  latitudeDelta: km / KM_PER_DEGREE,
  longitudeDelta: km / (KM_PER_DEGREE * Math.cos((point.lat * Math.PI) / 180)),
});

export type MapHandle = MapView;

type MapProps = ComponentProps<typeof MapView> & { ref?: Ref<MapView> };

function MapUnavailable({ style }: Pick<MapProps, 'style'>) {
  const t = useTranslations('app.location');
  const colors = useColors();
  return (
    <View style={[style, styles.fallback, { backgroundColor: colors.s2 }]}>
      <MapPinOff size={22} color={colors.fg3} />
      <Text variant="footnote" tone="fg3" align="center">
        {t('mapUnavailable')}
      </Text>
    </View>
  );
}

export function Map({ ref, ...props }: MapProps) {
  const { scheme } = useTheme();
  if (!env.mapsAvailable) return <MapUnavailable style={props.style} />;
  return (
    <MapView
      ref={ref}
      userInterfaceStyle={scheme}
      showsUserLocation
      showsMyLocationButton={false}
      showsCompass={false}
      toolbarEnabled={false}
      pitchEnabled={false}
      rotateEnabled={false}
      loadingEnabled
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  fallback: { alignItems: 'center', justifyContent: 'center', gap: space[2], padding: space[4] },
});
