import { router } from 'expo-router';
import { Bell } from 'lucide-react-native';
import { useTranslations } from 'use-intl';
import { useColors } from '@/shared/theme';
import { IconButton } from '@/shared/ui';

export function NotificationsButton() {
  const t = useTranslations('app.notifications');
  const colors = useColors();
  return (
    <IconButton label={t('open')} onPress={() => router.push('/notifications')}>
      <Bell size={22} color={colors.fg} strokeWidth={1.7} />
    </IconButton>
  );
}
