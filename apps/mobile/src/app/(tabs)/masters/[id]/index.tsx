import { useLocalSearchParams } from 'expo-router';
import { useTranslations } from 'use-intl';
import { useMaster } from '@/entities/master';
import { useViewer } from '@/entities/session';
import { DetailState } from '@/widgets/detail-state';
import { MasterDetailView } from '@/widgets/master-detail';

export default function MasterScreen() {
  const t = useTranslations('master');
  const { id } = useLocalSearchParams<{ id: string }>();
  const viewer = useViewer();
  const master = useMaster(id, viewer?.id ?? null);
  if (master.data) return <MasterDetailView master={master.data} />;
  return <DetailState status={master.isPending ? 'loading' : master.isError ? 'error' : 'missing'} missingTitle={t('notFound')} onRetry={() => void master.refetch()} />;
}
