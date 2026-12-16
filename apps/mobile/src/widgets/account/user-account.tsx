import { JOB_LIFETIME_DAYS, type MyJob } from '@e-master/api';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { MyJobCard, useMyJobs } from '@/entities/job';
import { useJobActions } from '@/features/manage-job';
import { useNow } from '@/shared/lib/use-now';
import { icon, radius, space, useColors } from '@/shared/theme';
import { Button, EmptyState, ErrorState, RefreshIndicator, Skeleton, SkeletonList, Stagger, Text } from '@/shared/ui';

const SEPARATOR = 12;

export function UserAccount() {
  const t = useTranslations();
  const colors = useColors();
  const now = useNow();
  const jobs = useMyJobs(true);
  const actions = useJobActions();
  const items = jobs.data ?? [];
  const newJob = useCallback(() => router.push('/job/new'), []);
  const open = useCallback((job: MyJob) => (job.status === 'ACTIVE' ? router.push(`/jobs/${job.id}`) : actions.open(job)), [actions]);

  return (
    <FlashList<MyJob>
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <Stagger index={index}>
          <MyJobCard job={item} now={now} onPress={open} onActions={actions.open} />
        </Stagger>
      )}
      ItemSeparatorComponent={() => <View style={{ height: SEPARATOR }} />}
      ListHeaderComponent={items.length > 0 ? <Button label={t('profile.newJob')} icon={<Plus size={icon.size.md} color={colors.onAccent} />} block onPress={newJob} style={styles.cta} /> : null}
      ListEmptyComponent={
        jobs.isPending ? (
          <SkeletonList count={3} render={() => <Skeleton height={120} radius={radius.xxl} style={{ marginBottom: SEPARATOR }} />} />
        ) : jobs.isError ? (
          <ErrorState onRetry={() => void jobs.refetch()} />
        ) : (
          <EmptyState title={t('app.myJobs.emptyTitle')} text={t('app.myJobs.emptyText')} action={{ label: t('nav.postJob'), onPress: newJob }} />
        )
      }
      ListFooterComponent={
        items.length > 0 ? (
          <Text variant="footnote" tone="fg3" align="center" style={styles.note}>
            {t('profile.jobsNote', { days: JOB_LIFETIME_DAYS })}
          </Text>
        ) : null
      }
      refreshControl={<RefreshIndicator refreshing={jobs.isRefetching} onRefresh={() => void jobs.refetch()} />}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}
      style={{ backgroundColor: colors.bg }}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: space[4] },
  cta: { marginBottom: space[4] },
  note: { marginTop: space[5] },
});
