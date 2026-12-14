import { JOB_STATUS_TONE, type JobStatus } from '@e-master/api';
import { useTranslations } from 'use-intl';
import { Badge } from '@/shared/ui';

export function JobStatusBadge({ status }: { status: JobStatus }) {
  const t = useTranslations('jobStatus');
  return <Badge label={t(status)} tone={JOB_STATUS_TONE[status]} dot />;
}
