import type { JobSummary } from '@e-master/api';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { useDistrictName, useRegion } from '@/entities/district';
import { JobCard, useJobsList } from '@/entities/job';
import { useSession } from '@/entities/session';
import { activeDistrict, FilterBar, isFiltered, toJobsQuery, useFilters } from '@/features/catalog-filters';
import { useNow } from '@/shared/lib/use-now';
import { radius, space, useColors } from '@/shared/theme';
import { EmptyState, ErrorState, RefreshIndicator, SegmentedControl, Skeleton, SkeletonList, Stagger, Text } from '@/shared/ui';
import { JobsMap } from './jobs-map';

const SEPARATOR = 10;

type Mode = 'list' | 'map';

export function JobsCatalog() {
  const t = useTranslations();
  const colors = useColors();
  const now = useNow();
  const viewer = useSession((state) => state.user?.id ?? null);
  const filters = useFilters((state) => state.jobs);
  const setFilters = useFilters((state) => state.setJobs);
  const resetFilters = useFilters((state) => state.resetJobs);
  const districtName = useDistrictName();
  const region = useRegion();
  const district = activeDistrict(region, filters.district);
  const [mode, setMode] = useState<Mode>('list');
  const query = useMemo(() => toJobsQuery(filters, region), [filters, region]);
  const list = useJobsList(query, viewer);
  const items = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);
  const total = list.data?.pages[0]?.total ?? 0;
  const open = useCallback((id: string) => router.push(`/jobs/${id}`), []);

  const filterBar = (
    <View style={styles.filters}>
      <SegmentedControl
        label={t('jobs.layout')}
        segments={[
          { value: 'list', label: t('jobs.showList') },
          { value: 'map', label: t('jobs.map') },
        ]}
        value={mode}
        onChange={setMode}
      />
      <FilterBar category={filters.category} district={district} onChange={setFilters} />
      {list.isSuccess && (
        <Text variant="footnote" tone="fg3" tabular>
          {t('app.jobs.count', { count: total, district: districtName(district) })}
        </Text>
      )}
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      {mode === 'map' ? (
        <>
          <View style={styles.mapFilters}>{filterBar}</View>
          <JobsMap jobs={items} onOpen={open} bottomInset={0} />
        </>
      ) : (
        <FlashList<JobSummary>
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Stagger index={index}>
              <JobCard job={item} now={now} onPress={open} />
            </Stagger>
          )}
          ItemSeparatorComponent={() => <View style={{ height: SEPARATOR }} />}
          ListHeaderComponent={filterBar}
          ListEmptyComponent={
            list.isPending ? (
              <SkeletonList count={6} render={() => <Skeleton height={110} radius={radius.xxl} style={{ marginBottom: SEPARATOR }} />} />
            ) : list.isError ? (
              <ErrorState onRetry={() => void list.refetch()} />
            ) : (
              <EmptyState title={t('ui.noResults')} illustration="search" text={t('jobs.empty')} action={isFiltered(filters, region) ? { label: t('common.resetFilters'), onPress: resetFilters } : undefined} />
            )
          }
          onEndReached={() => list.hasNextPage && !list.isFetchingNextPage && void list.fetchNextPage()}
          onEndReachedThreshold={0.6}
          refreshControl={<RefreshIndicator refreshing={list.isRefetching && !list.isFetchingNextPage} onRefresh={() => void list.refetch()} />}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={styles.content}
          ListFooterComponent={list.isFetchingNextPage ? <Skeleton height={110} radius={radius.xxl} style={{ marginTop: SEPARATOR }} /> : null}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: space[4], paddingBottom: space[6] },
  filters: { gap: space[2.5], paddingTop: space[2], paddingBottom: space[3.5] },
  mapFilters: { paddingHorizontal: space[4] },
});
