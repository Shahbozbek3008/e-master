import { useTranslations } from 'use-intl';
import { EmptyState } from './empty-state';

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  const t = useTranslations('app.state');
  return <EmptyState title={t('loadFailed')} text={t('loadFailedText')} action={{ label: t('retry'), onPress: onRetry }} />;
}
