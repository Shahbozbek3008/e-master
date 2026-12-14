import { BellOff } from 'lucide-react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { useRole } from '@/entities/session';
import { usePushPermission } from '@/features/notifications';
import { radius, space, useColors } from '@/shared/theme';
import { Button, EmptyState, Text } from '@/shared/ui';

export function NotificationsView() {
  const t = useTranslations('app.notifications');
  const colors = useColors();
  const role = useRole();
  const push = usePushPermission();
  const off = push.status === 'denied' || push.status === 'undetermined';
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content} style={{ backgroundColor: colors.bg }}>
      {off && (
        <View style={[styles.banner, { backgroundColor: colors.s1, borderColor: colors.line }]}>
          <BellOff size={20} color={colors.fg2} />
          <View style={styles.bannerText}>
            <Text variant="callout" weight="semibold">
              {t('offTitle')}
            </Text>
            <Text variant="footnote" tone="fg3">
              {t('offText')}
            </Text>
          </View>
          <Button label={t('enable')} compact onPress={() => void push.request()} />
        </View>
      )}
      <EmptyState title={t('emptyTitle')} illustration="notifications" text={role === 'MASTER' ? t('emptyMaster') : t('emptyUser')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: space[4], gap: space[4] },
  banner: { flexDirection: 'row', alignItems: 'center', gap: space[3], padding: space[3.5], borderRadius: radius.xxl, borderWidth: 1 },
  bannerText: { flex: 1, gap: space[0.5] },
});
