import { Stack } from 'expo-router';
import { useTranslations } from 'use-intl';
import { NotificationsButton } from '@/features/notifications';
import { isIOS } from '@/shared/theme';
import { useStackOptions } from '@/shared/ui';

export default function JobsStack() {
  const t = useTranslations('jobs');
  const options = useStackOptions();
  return (
    <Stack screenOptions={options}>
      <Stack.Screen name="index" options={{ title: t('title'), headerLargeTitle: isIOS, headerRight: () => <NotificationsButton /> }} />
      <Stack.Screen name="[id]" options={{ title: '' }} />
    </Stack>
  );
}
