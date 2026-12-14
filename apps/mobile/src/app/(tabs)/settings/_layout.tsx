import { Stack } from 'expo-router';
import { useTranslations } from 'use-intl';
import { isIOS } from '@/shared/theme';
import { useStackOptions } from '@/shared/ui';

export default function SettingsStack() {
  const t = useTranslations('app.settings');
  const options = useStackOptions();
  return (
    <Stack screenOptions={options}>
      <Stack.Screen name="index" options={{ title: t('title'), headerLargeTitle: isIOS }} />
    </Stack>
  );
}
