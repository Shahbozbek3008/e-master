import type { Review } from '@e-master/api';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { useRelativeTime } from '@/shared/i18n';
import { icon, space } from '@/shared/theme';
import { Badge, RatingStars, Text } from '@/shared/ui';

type ReviewItemProps = { review: Review; now: number };

/** One client review: who, how many stars, when, and what they wrote. Read as a single sentence by screen readers. */
export const ReviewItem = memo(function ReviewItem({ review, now }: ReviewItemProps) {
  const t = useTranslations('app.reviews');
  const ago = useRelativeTime();
  const when = ago(review.createdAt, now);
  const author = review.mine ? `${review.authorName} (${t('you')})` : review.authorName;
  return (
    <View style={styles.item} accessible accessibilityLabel={`${author}, ${t('starLabel', { score: review.score })}, ${when}. ${review.text}`}>
      <View style={styles.head}>
        <Text variant="callout" weight="semibold" numberOfLines={1} style={styles.name}>
          {review.authorName}
        </Text>
        {review.mine && <Badge label={t('you')} tone="accent" />}
      </View>
      <View style={styles.meta}>
        <RatingStars value={review.score} size={icon.size.xs} />
        <Text variant="caption" tone="fg3">
          {when}
          {review.updatedAt ? ` · ${t('edited')}` : ''}
        </Text>
      </View>
      <Text variant="body" tone="fg2">
        {review.text}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  item: { gap: space[1] },
  head: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  name: { flexShrink: 1 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: space[2], marginBottom: space[0.5] },
});
