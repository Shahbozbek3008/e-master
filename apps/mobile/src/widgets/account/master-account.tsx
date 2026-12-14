import { router } from 'expo-router';
import { Eye } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslations } from 'use-intl';
import { useViewer } from '@/entities/session';
import { ProfileEditor, StatusCard, useMyProfile, useToggleBusy } from '@/features/master-profile';
import { useErrorMessage } from '@/shared/api';
import { radius, space, useColors } from '@/shared/theme';
import { Button, ErrorState, Skeleton, Switch, Text, toast } from '@/shared/ui';

function BusyRow({ busy }: { busy: boolean }) {
  const t = useTranslations();
  const colors = useColors();
  const errorMessage = useErrorMessage();
  const toggle = useToggleBusy();
  const change = (next: boolean) =>
    toggle.mutate(next, {
      onSuccess: () => toast(next ? t('profile.busyOn') : t('profile.busyOff')),
      onError: (error) => toast(errorMessage(error)),
    });
  return (
    <View style={[styles.busy, { backgroundColor: colors.s1, borderColor: colors.line }]}>
      <View style={styles.busyText}>
        <Text variant="callout" weight="semibold">
          {t('profile.busyTitle')}
        </Text>
        <Text variant="footnote" tone="fg3">
          {busy ? t('app.masterProfile.busyOn') : t('app.masterProfile.busyOff')}
        </Text>
      </View>
      <Switch value={busy} onChange={change} label={t('profile.busyTitle')} />
    </View>
  );
}

export function MasterAccount() {
  const t = useTranslations();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const viewer = useViewer();
  const profile = useMyProfile(true);

  if (profile.isPending) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.bg, paddingTop: insets.top + 64 }]}>
        <Skeleton height={64} radius={radius.xxl} />
        <Skeleton height={52} radius={radius.xl} />
        <Skeleton height={52} radius={radius.xl} />
      </View>
    );
  }
  if (profile.isError) return <ErrorState onRetry={() => void profile.refetch()} />;

  const data = profile.data;
  const header = (
    <View style={styles.header}>
      <StatusCard profile={data} />
      {data && data.status === 'ACTIVE' && <BusyRow busy={data.busy} />}
      {data && viewer && data.status === 'ACTIVE' && (
        <Button label={t('profile.preview')} variant="secondary" compact icon={<Eye size={16} color={colors.fg} />} onPress={() => router.push(`/masters/${viewer.id}`)} style={styles.preview} />
      )}
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <ProfileEditor key={data ? 'filled' : 'new'} profile={data} header={header} bottomInset={0} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  loading: { flex: 1, padding: space[4], gap: space[3] },
  header: { gap: space[3] },
  busy: { flexDirection: 'row', alignItems: 'center', gap: space[3], padding: space[3.5], borderRadius: radius.xxl, borderWidth: 1 },
  busyText: { flex: 1, gap: space[0.5] },
  preview: { alignSelf: 'flex-start' },
});
