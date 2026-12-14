import { districtsOf, regionOf, type RegionSlug } from '@e-master/api';
import { useCallback, useMemo } from 'react';
import { useLocale, useTranslations } from 'use-intl';
import type { SelectOption } from '@/shared/ui';
import { useRegion } from './location';
import { ALL_DISTRICTS, districtLabel, isCity, regionLabel } from './region';

export function useDistrictLabel() {
  const locale = useLocale();
  return useCallback((slug: string) => districtLabel(slug, locale), [locale]);
}

export function useDistrictKindLabel() {
  const t = useTranslations('districts');
  const locale = useLocale();
  return useCallback((slug: string) => (isCity(slug) ? t('citySuffix', { name: districtLabel(slug, locale) }) : districtLabel(slug, locale)), [t, locale]);
}

export function useDistrictOptions({ withAll = true, region }: { withAll?: boolean; region?: RegionSlug } = {}) {
  const t = useTranslations('districts');
  const locale = useLocale();
  const current = useRegion();
  const kindLabel = useDistrictKindLabel();
  const target = region ?? current;
  return useMemo(() => {
    const items: SelectOption<string>[] = districtsOf(target).map((district) => ({ value: district.slug, label: kindLabel(district.slug) }));
    return withAll ? [{ value: ALL_DISTRICTS, label: t('whole', { region: regionLabel(target, locale, 'full') }) }, ...items] : items;
  }, [t, locale, withAll, target, kindLabel]);
}

export function useDistrictName() {
  const t = useTranslations('districts');
  const locale = useLocale();
  const region = useRegion();
  return useCallback(
    (slug: string | null | undefined) => (!slug || slug === ALL_DISTRICTS ? t('whole', { region: regionLabel(region, locale, 'full') }) : districtLabel(slug, locale)),
    [t, locale, region],
  );
}

export const workRegionOf = (districts: string[] | undefined, fallback: RegionSlug) => districts?.map(regionOf).find(Boolean) ?? fallback;
