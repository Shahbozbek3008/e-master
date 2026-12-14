import { useMemo } from 'react';
import { useTranslations } from 'use-intl';
import type { SelectOption } from '@/shared/ui';
import { ALL_DISTRICTS, districtLabel, regionDistricts, regionLabel } from './region';

export function useDistrictOptions({ withAll = true }: { withAll?: boolean } = {}) {
  const t = useTranslations('districts');
  return useMemo(() => {
    const items: SelectOption<string>[] = regionDistricts().map((district) => ({ value: district.slug, label: districtLabel(district.slug) }));
    return withAll ? [{ value: ALL_DISTRICTS, label: t('whole', { region: regionLabel() }) }, ...items] : items;
  }, [t, withAll]);
}

export function useDistrictName() {
  const t = useTranslations('districts');
  return (slug: string | null | undefined) => (!slug || slug === ALL_DISTRICTS ? t('whole', { region: regionLabel() }) : districtLabel(slug));
}
