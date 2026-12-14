import type { GeoPoint } from '@e-master/api';
import { LocateFixed, MapPin } from 'lucide-react-native';
import { useRef } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Marker } from 'react-native-maps';
import { useTranslations } from 'use-intl';
import { districtAt, isInsideCountry, regionCenter, regionSpanKm, useDistrictLabel, useRegion } from '@/entities/district';
import { useLocate } from '@/features/location';
import { haptics } from '@/shared/lib/haptics';
import { radius, size, space, useColors } from '@/shared/theme';
import { Map, regionAround, Tap, Text, toast, type MapHandle } from '@/shared/ui';

const MAP_HEIGHT = 240;
const PIN_KM = 2;

type LocationPickerProps = { value: GeoPoint | null; onChange: (point: GeoPoint) => void; error?: string };

export function LocationPicker({ value, onChange, error }: LocationPickerProps) {
  const t = useTranslations();
  const districtLabel = useDistrictLabel();
  const colors = useColors();
  const map = useRef<MapHandle>(null);
  const { locate, busy } = useLocate();
  const region = useRegion();
  const district = value ? districtAt(value) : null;

  const place = (point: GeoPoint) => {
    if (!isInsideCountry(point)) {
      toast(t('app.location.outside'));
      return;
    }
    haptics.selection();
    onChange(point);
  };

  const locateMe = async () => {
    const point = await locate();
    if (!point) return;
    place(point);
    map.current?.animateToRegion(regionAround(point, PIN_KM), 350);
  };

  return (
    <View style={styles.wrap}>
      <View style={[styles.frame, { borderColor: error ? colors.bad : colors.line2 }]}>
        <Map
          ref={map}
          style={StyleSheet.absoluteFill}
          initialRegion={regionAround(value ?? regionCenter(region), value ? PIN_KM : regionSpanKm(region))}
          onPress={(event) => place({ lat: event.nativeEvent.coordinate.latitude, lng: event.nativeEvent.coordinate.longitude })}
        >
          {value && (
            <Marker
              coordinate={{ latitude: value.lat, longitude: value.lng }}
              draggable
              onDragEnd={(event) => place({ lat: event.nativeEvent.coordinate.latitude, lng: event.nativeEvent.coordinate.longitude })}
              pinColor={colors.accent}
            />
          )}
        </Map>
        <Tap
          accessibilityRole="button"
          accessibilityLabel={t('postJob.myLocation')}
          onPress={() => void locateMe()}
          disabled={busy}
          style={[styles.locate, { backgroundColor: colors.s1, borderColor: colors.line2 }]}
        >
          {busy ? <ActivityIndicator color={colors.fg2} /> : <LocateFixed size={20} color={colors.fg} />}
        </Tap>
      </View>
      <View style={styles.status}>
        <MapPin size={16} color={value ? colors.ok : colors.fg3} />
        <Text variant="footnote" tone={error ? 'bad' : value ? 'fg' : 'fg3'} style={styles.statusText}>
          {district ? t('app.postJob.pinSet', { district: districtLabel(district) }) : (error ?? t('app.postJob.tapMap'))}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space[2] },
  frame: { height: MAP_HEIGHT, borderRadius: radius.xxl, borderWidth: 1, overflow: 'hidden' },
  locate: { position: 'absolute', right: 10, bottom: 10, width: size.touch, height: size.touch, borderRadius: radius.xl, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  status: { flexDirection: 'row', alignItems: 'center', gap: space[1.5] },
  statusText: { flex: 1 },
});
