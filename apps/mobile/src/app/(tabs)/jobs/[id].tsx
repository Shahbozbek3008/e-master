import { useLocalSearchParams } from 'expo-router';
import { useTranslations } from 'use-intl';
import { useJob } from '@/entities/job';
import { useViewer } from '@/entities/session';
import { DetailState } from '@/widgets/detail-state';
import { JobDetailView } from '@/widgets/job-detail';

export default function JobScreen() {
  const t = useTranslations('job');
  const { id } = useLocalSearchParams<{ id: string }>();
  const viewer = useViewer();
  const job = useJob(id, viewer?.id ?? null);
  if (job.data) return <JobDetailView job={job.data} />;
  return <DetailState status={job.isPending ? 'loading' : job.isError ? 'error' : 'missing'} missingTitle={t('notFound')} onRetry={() => void job.refetch()} />;
}
