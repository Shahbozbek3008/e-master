import { weekdayRuns, WEEKDAYS, type MasterDetail } from '@e-master/api';
import { useTranslations } from 'use-intl';
import { useDistrictLabel } from '@/entities/district';
import { usePrice } from '@/shared/i18n';

const MONTH = 30 * 86_400_000;

export type Highlight = { key: string; title: string; text: string };

export function useMasterTerms(master: MasterDetail, now: number) {
  const t = useTranslations();
  const districtLabel = useDistrictLabel();
  const price = usePrice();

  const highlights: Highlight[] = [
    master.visitFee !== null && {
      key: 'visit',
      title: master.visitFee === 0 ? t('master.hlVisitFree') : t('master.hlVisitPaid', { amount: price.amount(master.visitFee) }),
      text: t('master.hlVisitText'),
    },
    master.warrantyMonths !== null && master.warrantyMonths > 0 && { key: 'warranty', title: t('master.hlWarranty', { count: master.warrantyMonths }), text: t('master.hlWarrantyText') },
    master.teamSize !== null &&
      (master.teamSize > 1
        ? { key: 'team', title: t('master.hlCrew', { count: master.teamSize }), text: t('master.hlCrewText') }
        : { key: 'team', title: t('master.hlSolo'), text: t('master.hlSoloText') }),
  ].filter((item): item is Highlight => !!item);

  const days =
    master.workDays.length === WEEKDAYS.length
      ? t('master.everyDay')
      : weekdayRuns(master.workDays)
          .map(([from, to]) => (from === to ? t(`weekdays.${from}`) : `${t(`weekdays.${from}`)}–${t(`weekdays.${to}`)}`))
          .join(', ');
  const hours = master.workHours ? `${master.workHours.from}–${master.workHours.to}` : '';
  const months = Math.max(0, Math.floor((now - Date.parse(master.memberSince)) / MONTH));

  const overview = [
    (days || hours) && [days, hours].filter(Boolean).join(' · '),
    master.payments.length > 0 && t('master.ovPayment', { methods: master.payments.map((method) => t(`payments.${method}`)).join(', ') }),
    master.languages.length > 0 && t('master.ovLanguages', { languages: master.languages.map((language) => t(`spokenLanguages.${language}`)).join(', ') }),
    ...master.terms.map((term) => t(`workTerms.${term}`)),
    months < 1
      ? t('master.ovMemberNew')
      : t('master.ovMember', { since: months >= 12 ? t('master.memberYears', { count: Math.floor(months / 12) }) : t('master.memberMonths', { count: months }) }),
  ].filter((item): item is string => !!item);

  const areas = master.districts.map(districtLabel).join(', ');

  return { highlights, overview, areas };
}
