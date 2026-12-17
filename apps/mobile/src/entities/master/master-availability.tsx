import { useTranslations } from 'use-intl';
import { Badge } from '@/shared/ui';

/** One availability badge for every place a master appears, so the catalog and the profile never disagree. */
export function MasterAvailability({ busy }: { busy: boolean }) {
  const t = useTranslations('masters');
  return busy ? <Badge label={t('busy')} tone="warn" dot /> : <Badge label={t('available')} tone="ok" dot />;
}
