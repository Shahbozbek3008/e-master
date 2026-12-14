import { router, Stack } from 'expo-router';
import { View } from 'react-native';
import { useTranslations } from 'use-intl';
import { useColors } from '@/shared/theme';
import { EmptyState } from '@/shared/ui';

export default function NotFound() {
  const t = useTranslations('notFound');
  const colors = useColors();
  return (
    <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.bg }}>
      <Stack.Screen options={{ title: '' }} />
      <EmptyState title={t('title')} illustration="notFound" text={t('text')} action={{ label: t('home'), onPress: () => router.replace('/masters') }} />
    </View>
  );
}
