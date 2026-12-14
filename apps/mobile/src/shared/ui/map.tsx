import { Camera, GeoJSONSource, Layer, Map as MapLibre, Marker, NativeUserLocation, type CameraRef } from '@maplibre/maplibre-react-native';
import * as Location from 'expo-location';
import type { Feature, Polygon } from 'geojson';
import { useImperativeHandle, useMemo, useRef, type ReactElement, type ReactNode, type Ref } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { elevation, radius, useColors, useTheme } from '@/shared/theme';

export type GeoPoint = { lat: number; lng: number };

export type MapHandle = { flyTo: (point: GeoPoint, km: number) => void };

const STYLES = { light: 'https://tiles.openfreemap.org/styles/positron', dark: 'https://tiles.openfreemap.org/styles/dark' } as const;
const EARTH_KM = 40075;
const VIEW_DP = 380;
const TILE_DP = 512;
const FLY_MS = 450;
const CIRCLE_STEPS = 48;
const KM_PER_DEGREE = 111.32;

const zoomFor = (point: GeoPoint, km: number) => Math.log2((EARTH_KM * Math.cos((point.lat * Math.PI) / 180) * VIEW_DP) / (TILE_DP * km));

const lngLat = (point: GeoPoint): [number, number] => [point.lng, point.lat];

type MapProps = {
  ref?: Ref<MapHandle>;
  style?: StyleProp<ViewStyle>;
  center: GeoPoint;
  km: number;
  interactive?: boolean;
  showsUser?: boolean;
  onPress?: (point: GeoPoint) => void;
  children?: ReactNode;
};

export function Map({ ref, style, center, km, interactive = true, showsUser = true, onPress, children }: MapProps) {
  const { scheme } = useTheme();
  const camera = useRef<CameraRef>(null);
  const [permission] = Location.useForegroundPermissions();
  useImperativeHandle(ref, () => ({ flyTo: (point, span) => camera.current?.easeTo({ center: lngLat(point), zoom: zoomFor(point, span), duration: FLY_MS }) }), []);
  return (
    <MapLibre
      style={style}
      mapStyle={STYLES[scheme]}
      logo={false}
      compass={false}
      attribution
      attributionPosition={{ bottom: 4, left: 4 }}
      touchRotate={false}
      touchPitch={false}
      dragPan={interactive}
      touchZoom={interactive}
      doubleTapZoom={interactive}
      doubleTapHoldZoom={interactive}
      onPress={onPress ? (event) => onPress({ lat: event.nativeEvent.lngLat[1], lng: event.nativeEvent.lngLat[0] }) : undefined}
    >
      <Camera ref={camera} initialViewState={{ center: lngLat(center), zoom: zoomFor(center, km) }} />
      {showsUser && permission?.granted && <NativeUserLocation />}
      {children}
    </MapLibre>
  );
}

type MapMarkerProps = { id: string; point: GeoPoint; onPress?: () => void; children: ReactElement };

export function MapMarker({ id, point, onPress, children }: MapMarkerProps) {
  return (
    <Marker
      id={id}
      lngLat={lngLat(point)}
      anchor="bottom"
      onPress={(event) => {
        event.stopPropagation();
        onPress?.();
      }}
    >
      {children}
    </Marker>
  );
}

const circleShape = (center: GeoPoint, meters: number): Feature<Polygon> => {
  const km = meters / 1000;
  const dLat = km / KM_PER_DEGREE;
  const dLng = km / (KM_PER_DEGREE * Math.cos((center.lat * Math.PI) / 180));
  const ring = Array.from({ length: CIRCLE_STEPS + 1 }, (_, index) => {
    const angle = (index / CIRCLE_STEPS) * 2 * Math.PI;
    return [center.lng + dLng * Math.cos(angle), center.lat + dLat * Math.sin(angle)];
  });
  return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [ring] } };
};

type MapCircleProps = { id: string; center: GeoPoint; meters: number; fill: string; stroke: string };

export function MapCircle({ id, center, meters, fill, stroke }: MapCircleProps) {
  const shape = useMemo(() => circleShape(center, meters), [center, meters]);
  return (
    <GeoJSONSource id={id} data={shape}>
      <Layer id={`${id}-fill`} type="fill" paint={{ 'fill-color': fill }} />
      <Layer id={`${id}-line`} type="line" paint={{ 'line-color': stroke, 'line-width': 1 }} />
    </GeoJSONSource>
  );
}

export function PinMark() {
  const colors = useColors();
  return (
    <View style={pin.wrap}>
      <View style={[pin.head, { backgroundColor: colors.accent, borderColor: colors.bg }]}>
        <View style={[pin.dot, { backgroundColor: colors.bg }]} />
      </View>
      <View style={[pin.tip, { borderTopColor: colors.accent }]} />
    </View>
  );
}

const pin = StyleSheet.create({
  wrap: { alignItems: 'center' },
  head: { width: 30, height: 30, borderRadius: radius.pill, borderWidth: 3, alignItems: 'center', justifyContent: 'center', boxShadow: elevation.raised },
  dot: { width: 8, height: 8, borderRadius: radius.pill },
  tip: { width: 0, height: 0, borderLeftWidth: 6, borderRightWidth: 6, borderTopWidth: 8, borderLeftColor: 'transparent', borderRightColor: 'transparent', marginTop: -2 },
});
