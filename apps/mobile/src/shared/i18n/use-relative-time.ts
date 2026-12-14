import { relativeTime } from '@e-master/i18n';
import { useTranslations } from 'use-intl';

export function useRelativeTime() {
  const t = useTranslations();
  return (iso: string, now: number) => {
    const { key, count } = relativeTime(iso, now);
    return t(key, { count });
  };
}
