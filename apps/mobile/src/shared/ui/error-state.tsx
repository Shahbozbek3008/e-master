import { useNetInfo } from '@react-native-community/netinfo';
import { useTranslations } from 'use-intl';
import { EmptyState } from './empty-state';

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  const t = useTranslations('app.state');
  const offline = useNetInfo().isConnected === false;
  return (
    <EmptyState
      illustration={offline ? 'offline' : 'error'}
      title={offline ? t('offlineTitle') : t('loadFailed')}
      text={offline ? t('offlineText') : t('loadFailedText')}
      action={{ label: t('retry'), onPress: onRetry }}
    />
  );
}
