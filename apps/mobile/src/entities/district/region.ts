import { ALL_DISTRICTS, DEFAULT_REGION, districtName, districtsOf, getRegion, nearestDistrict, regionName, type GeoPoint } from '@e-master/api';
import type { Locale } from '@e-master/i18n';

export const REGION = DEFAULT_REGION;

export { ALL_DISTRICTS };

export const regionCenter = () => getRegion(REGION).center;

export const districtLabel = (slug: string, locale: Locale) => districtName(slug, locale);

export const regionLabel = (locale: Locale, variant: 'full' | 'short' = 'short') => regionName(REGION, locale, variant);

export const regionDistricts = () => districtsOf(REGION);

export const districtAt = (point: GeoPoint) => nearestDistrict(point, REGION).slug;

const BOUNDS_KM = 35;
const KM_PER_DEGREE = 111;

export function isInsideRegion(point: GeoPoint) {
  const center = regionCenter();
  const dLat = (point.lat - center.lat) * KM_PER_DEGREE;
  const dLng = (point.lng - center.lng) * KM_PER_DEGREE * Math.cos((center.lat * Math.PI) / 180);
  return Math.hypot(dLat, dLng) <= BOUNDS_KM;
}
