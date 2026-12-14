import { Stack } from 'expo-router';
import { useTranslations } from 'use-intl';
import { useStackOptions } from '@/shared/ui';

export default function MastersStack() {
  const t = useTranslations('app.tabs');
  const options = useStackOptions();
  return (
    <Stack screenOptions={options}>
      <Stack.Screen name="index" options={{ title: t('masters'), headerShown: false }} />
      <Stack.Screen name="[id]" options={{ title: '' }} />
    </Stack>
  );
}
