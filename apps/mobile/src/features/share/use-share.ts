import type { JobSummary, MasterSummary } from '@e-master/api';
import { useCallback } from 'react';
import { Share } from 'react-native';
import { useTranslations } from 'use-intl';
import { links } from '@/shared/config/links';
import { isIOS } from '@/shared/theme';

export function useShare() {
  const t = useTranslations();

  const share = useCallback((title: string, url: string) => {
    Share.share(isIOS ? { url, message: title } : { title, message: `${title}\n${url}` }).catch(() => undefined);
  }, []);

  return {
    master: (master: Pick<MasterSummary, 'id' | 'name' | 'category'>) =>
      share(t('app.share.master', { name: master.name, category: t(`categories.${master.category}`) }), links.master(master.id)),
    job: (job: Pick<JobSummary, 'id' | 'title'>) => share(job.title, links.job(job.id)),
  };
}
