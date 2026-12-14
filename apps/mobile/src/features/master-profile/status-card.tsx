import { MOD_STATUS_TONE, type MyMasterProfile } from '@e-master/api';
import { View } from 'react-native';
import { useTranslations } from 'use-intl';
import { makeStyles, radius, space, toneColors, useColors } from '@/shared/theme';
import { Text } from '@/shared/ui';

export function StatusCard({ profile }: { profile: MyMasterProfile | null }) {
  const t = useTranslations();
  const colors = useColors();
  const styles = useStyles();
  const status = profile?.status;
  const tone = status ? MOD_STATUS_TONE[status] : 'muted';
  const skin = toneColors(colors, tone);
  const title = status === 'ACTIVE' ? t('app.masterProfile.statusActive') : status === 'PENDING' ? t('app.masterProfile.statusPending') : status === 'REJECTED' ? t('app.masterProfile.statusRejected') : status === 'BLOCKED' ? t('app.masterProfile.statusBlocked') : t('app.masterProfile.statusNew');
  const text =
    status === 'ACTIVE'
      ? t('app.masterProfile.statusActiveText')
      : status === 'PENDING'
        ? t('app.masterProfile.statusPendingText')
        : status === 'REJECTED' && profile?.rejection
          ? [t(`rejectReasons.${profile.rejection.reason}`), profile.rejection.comment].filter(Boolean).join(' — ')
          : status === 'BLOCKED'
            ? t('app.masterProfile.statusBlockedText')
            : t('app.masterProfile.statusNewText');

  return (
    <View style={[styles.card, { backgroundColor: skin.bg }]} accessibilityRole="summary">
      <View style={[styles.dot, { backgroundColor: skin.fg }]} />
      <View style={styles.copy}>
        <Text variant="callout" weight="semibold" style={{ color: skin.fg }}>
          {title}
        </Text>
        <Text variant="footnote" tone="fg2">
          {text}
        </Text>
      </View>
    </View>
  );
}

const useStyles = makeStyles(() => ({
  card: { flexDirection: 'row' as const, gap: space[3], padding: space[3.5], borderRadius: radius.xxl },
  dot: { width: 8, height: 8, borderRadius: radius.pill, marginTop: space[1.5] },
  copy: { flex: 1, gap: space[0.5] },
}));
