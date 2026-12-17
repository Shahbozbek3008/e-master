import type { Review } from '@e-master/api';
import { FlashList } from '@shopify/flash-list';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { RatingSummary, ReviewItem, useMasterReviews } from '@/entities/master';
import { useViewer } from '@/entities/session';
import { useNow } from '@/shared/lib/use-now';
import { radius, space, surface, useColors } from '@/shared/theme';
import { EmptyState, ErrorState, RefreshIndicator, Skeleton, SkeletonList } from '@/shared/ui';

function ReviewSkeleton() {
  return (
    <View style={styles.skeleton}>
      <Skeleton height={14} width="40%" />
      <Skeleton height={12} width="30%" />
      <Skeleton height={14} />
      <Skeleton height={14} width="80%" />
    </View>
  );
}

/** Every review of one master, newest first, under the rating tally. */
export function MasterReviewsList({ masterId }: { masterId: string }) {
  const t = useTranslations('app.reviews');
  const colors = useColors();
  const now = useNow();
  const viewer = useViewer();
  const list = useMasterReviews(masterId, viewer?.id ?? null);
  const items = list.data?.pages.flatMap((page) => page.items) ?? [];
  const breakdown = list.data?.pages[0]?.breakdown;

  return (
    <FlashList<Review>
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ReviewItem review={item} now={now} />}
      ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: colors.line }]} />}
      ListHeaderComponent={
        breakdown && items.length > 0 ? (
          <View style={[styles.summary, surface(colors)]}>
            <RatingSummary breakdown={breakdown} />
          </View>
        ) : null
      }
      ListEmptyComponent={
        list.isPending ? (
          <SkeletonList count={4} render={() => <ReviewSkeleton />} />
        ) : list.isError ? (
          <ErrorState onRetry={() => void list.refetch()} />
        ) : (
          <EmptyState illustration="search" title={t('empty')} text={t('emptyText')} />
        )
      }
      ListFooterComponent={list.isFetchingNextPage ? <ReviewSkeleton /> : null}
      onEndReached={() => list.hasNextPage && !list.isFetchingNextPage && void list.fetchNextPage()}
      onEndReachedThreshold={0.6}
      refreshControl={<RefreshIndicator refreshing={list.isRefetching && !list.isFetchingNextPage} onRefresh={() => void list.refetch()} />}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.content}
      style={{ backgroundColor: colors.bg }}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: space[4], paddingBottom: space[8] },
  summary: { borderRadius: radius.xxl, padding: space[4], marginBottom: space[5] },
  separator: { height: StyleSheet.hairlineWidth, marginVertical: space[3.5] },
  skeleton: { gap: space[2], marginBottom: space[5] },
});
