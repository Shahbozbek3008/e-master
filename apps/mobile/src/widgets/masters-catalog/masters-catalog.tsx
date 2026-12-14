import type { MasterSummary } from '@e-master/api';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { MasterCard, useMastersList } from '@/entities/master';
import { useDistrictName, useRegion } from '@/entities/district';
import { CallMasterButton } from '@/features/contact';
import { activeDistrict, FilterBar, isFiltered, SearchField, toMastersQuery, useDebounced, useFilters } from '@/features/catalog-filters';
import { NotificationsButton } from '@/features/notifications';
import { radius, space, useColors } from '@/shared/theme';
import { EmptyState, ErrorState, RefreshIndicator, SearchHeader, Skeleton, SkeletonList, Stagger, Text, useSearchHeader } from '@/shared/ui';

const SEPARATOR = 12;

function CardSkeleton() {
  return (
    <View style={styles.skeleton}>
      <View style={styles.skeletonHead}>
        <Skeleton width={68} height={68} radius={radius.lg} />
        <View style={styles.skeletonLines}>
          <Skeleton height={16} width="60%" />
          <Skeleton height={12} width="45%" />
          <Skeleton height={12} width="70%" />
        </View>
      </View>
      <Skeleton height={16} width="40%" />
      <Skeleton height={14} />
    </View>
  );
}

export function MastersCatalog() {
  const t = useTranslations();
  const colors = useColors();
  const filters = useFilters((state) => state.masters);
  const setFilters = useFilters((state) => state.setMasters);
  const resetFilters = useFilters((state) => state.resetMasters);
  const districtName = useDistrictName();
  const region = useRegion();
  const district = activeDistrict(region, filters.district);
  const q = useDebounced(filters.q);
  const query = useMemo(() => toMastersQuery(filters, q, region), [filters, q, region]);
  const list = useMastersList(query);
  const items = useMemo(() => list.data?.pages.flatMap((page) => page.items) ?? [], [list.data]);
  const total = list.data?.pages[0]?.total ?? 0;
  const open = useCallback((id: string) => router.push(`/masters/${id}`), []);
  const searching = filters.q.trim().length > 0;
  const setQuery = useCallback((value: string) => setFilters({ q: value }), [setFilters]);
  const { progress, onScroll, inset } = useSearchHeader();

  const header = (
    <View style={styles.header}>
      <FilterBar category={filters.category} district={district} onChange={setFilters} />
      {list.isSuccess && (
        <Text variant="footnote" tone="fg3" tabular>
          {t('app.masters.count', { count: total, district: districtName(district) })}
        </Text>
      )}
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <FlashList<MasterSummary>
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Stagger index={index}>
            <MasterCard master={item} onPress={open} action={<CallMasterButton masterId={item.id} name={item.name} />} />
          </Stagger>
        )}
        ItemSeparatorComponent={() => <View style={{ height: SEPARATOR }} />}
        ListHeaderComponent={header}
        ListEmptyComponent={
          list.isPending ? (
            <SkeletonList count={3} render={() => <CardSkeleton />} />
          ) : list.isError ? (
            <ErrorState onRetry={() => void list.refetch()} />
          ) : (
            <EmptyState
              illustration="search"
              title={t('ui.noResults')}
              text={t('masters.empty')}
              action={isFiltered(filters, region) || searching ? { label: t('common.resetFilters'), onPress: resetFilters } : undefined}
            />
          )
        }
        onEndReached={() => list.hasNextPage && !list.isFetchingNextPage && void list.fetchNextPage()}
        onEndReachedThreshold={0.6}
        refreshControl={<RefreshIndicator refreshing={list.isRefetching && !list.isFetchingNextPage} progressViewOffset={inset} onRefresh={() => void list.refetch()} />}
        keyboardDismissMode="on-drag"
        contentContainerStyle={[styles.content, { paddingTop: inset }]}
        ListFooterComponent={list.isFetchingNextPage ? <CardSkeleton /> : null}
        style={{ backgroundColor: colors.bg }}
        scrollIndicatorInsets={{ top: inset }}
        onScroll={onScroll}
        scrollEventThrottle={16}
      />
      <SearchHeader title={t('app.tabs.masters')} right={<NotificationsButton />} progress={progress}>
        <SearchField value={filters.q} onChange={setQuery} />
      </SearchHeader>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: space[4], paddingBottom: space[6] },
  header: { gap: space[2.5], paddingTop: space[0.5], paddingBottom: space[3.5] },
  skeleton: { gap: space[3], marginBottom: space[5] },
  skeletonHead: { flexDirection: 'row', gap: space[3] },
  skeletonLines: { flex: 1, gap: space[2], paddingTop: space[0.5] },
});
