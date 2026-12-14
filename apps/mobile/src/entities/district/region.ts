import { ALL_DISTRICTS, DEFAULT_REGION, districtName, getDistrict, getRegion, nearestDistrict, regionName, type GeoPoint, type RegionSlug } from '@e-master/api';
import type { Locale } from '@e-master/i18n';

export { ALL_DISTRICTS };

const COUNTRY = { south: 37.1, north: 45.6, west: 55.9, east: 73.2 };
const CITY_KM = 22;
const REGION_KM = 140;

export const regionCenter = (region: RegionSlug) => getRegion(region).center;

export const regionSpanKm = (region: RegionSlug) => (region === DEFAULT_REGION ? CITY_KM : REGION_KM);

export const districtLabel = (slug: string, locale: Locale) => districtName(slug, locale);

export const isCity = (slug: string) => getDistrict(slug)?.kind === 'city';

export const regionLabel = (region: RegionSlug, locale: Locale, variant: 'full' | 'short' = 'short') => regionName(region, locale, variant);

export const districtAt = (point: GeoPoint) => nearestDistrict(point).slug;

export const isInsideCountry = ({ lat, lng }: GeoPoint) => lat >= COUNTRY.south && lat <= COUNTRY.north && lng >= COUNTRY.west && lng <= COUNTRY.east;
