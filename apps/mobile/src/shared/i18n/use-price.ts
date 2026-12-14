import { formatNumber, type PriceUnit } from '@e-master/api';
import { useTranslations } from 'use-intl';

export function usePrice() {
  const t = useTranslations('common');
  const tu = useTranslations('units');
  return {
    amount: (value: number) => t('currency', { amount: formatNumber(value) }),
    perUnit: (value: number, unit: PriceUnit) => `${formatNumber(value)} ${t('currencyPer', { unit: tu(unit) })}`,
  };
}
