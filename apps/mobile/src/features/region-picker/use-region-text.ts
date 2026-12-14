import { useLocale } from 'use-intl';
import { ALL_DISTRICTS, regionLabel, useDistrictLabel, useLocation } from '@/entities/district';

export function useRegionText() {
  const locale = useLocale();
  const districtLabel = useDistrictLabel();
  const region = useLocation((state) => state.region);
  const district = useLocation((state) => state.district);
  const name = regionLabel(region, locale, 'short');
  return district === ALL_DISTRICTS ? name : `${name} · ${districtLabel(district)}`;
}
