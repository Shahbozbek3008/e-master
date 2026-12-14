import { router } from 'expo-router';
import { useTranslations } from 'use-intl';
import { EmptyState } from '@/shared/ui';

export function MasterGate() {
  const t = useTranslations('postJob');
  return (
    <EmptyState
      title={t('gateMasterTitle')}
      text={t('gateMasterText')}
      action={{
        label: t('gateMasterCta'),
        onPress: () => {
          router.back();
          router.navigate('/account');
        },
      }}
    />
  );
}
