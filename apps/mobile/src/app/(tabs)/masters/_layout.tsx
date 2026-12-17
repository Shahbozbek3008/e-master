import { Stack } from 'expo-router';
import { useTranslations } from 'use-intl';
import { useStackOptions } from '@/shared/ui';

export default function MastersStack() {
  const t = useTranslations('app.tabs');
  const tReviews = useTranslations('app.reviews');
  const options = useStackOptions();
  return (
    <Stack screenOptions={options}>
      <Stack.Screen name="index" options={{ title: t('masters'), headerShown: false }} />
      <Stack.Screen name="[id]/index" options={{ title: '' }} />
      <Stack.Screen name="[id]/reviews" options={{ title: tReviews('title') }} />
    </Stack>
  );
}
