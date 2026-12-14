import { useLocalSearchParams } from 'expo-router';
import { useTranslations } from 'use-intl';
import { useJob } from '@/entities/job';
import { useViewer } from '@/entities/session';
import { PostJobForm } from '@/features/post-job';
import { DetailState } from '@/widgets/detail-state';

export default function EditJobScreen() {
  const t = useTranslations('job');
  const { id } = useLocalSearchParams<{ id: string }>();
  const viewer = useViewer();
  const job = useJob(id, viewer?.id ?? null);
  if (job.data?.isOwner) return <PostJobForm job={job.data} />;
  return <DetailState status={job.isPending ? 'loading' : job.isError ? 'error' : 'missing'} missingTitle={t('notFound')} onRetry={() => void job.refetch()} />;
}
