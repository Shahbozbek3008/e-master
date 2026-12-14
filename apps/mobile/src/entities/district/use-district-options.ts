import { useCallback, useMemo } from 'react';
import { useLocale, useTranslations } from 'use-intl';
import type { SelectOption } from '@/shared/ui';
import { ALL_DISTRICTS, districtLabel, regionDistricts, regionLabel } from './region';

export function useDistrictLabel() {
  const locale = useLocale();
  return useCallback((slug: string) => districtLabel(slug, locale), [locale]);
}

export function useDistrictOptions({ withAll = true }: { withAll?: boolean } = {}) {
  const t = useTranslations('districts');
  const locale = useLocale();
  return useMemo(() => {
    const items: SelectOption<string>[] = regionDistricts().map((district) => ({ value: district.slug, label: districtLabel(district.slug, locale) }));
    return withAll ? [{ value: ALL_DISTRICTS, label: t('whole', { region: regionLabel(locale) }) }, ...items] : items;
  }, [t, locale, withAll]);
}

export function useDistrictName() {
  const t = useTranslations('districts');
  const locale = useLocale();
  return (slug: string | null | undefined) => (!slug || slug === ALL_DISTRICTS ? t('whole', { region: regionLabel(locale) }) : districtLabel(slug, locale));
}
