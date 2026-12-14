import { formatRating, type Rating } from '@e-master/api';
import { StyleSheet, View } from 'react-native';
import { useLocale, useTranslations } from 'use-intl';
import { space } from '@/shared/theme';
import { RatingStars, Text } from '@/shared/ui';

export function MasterRating({ rating }: { rating: Rating | null }) {
  const t = useTranslations('masters');
  const locale = useLocale();

  if (!rating || rating.count === 0) {
    return (
      <View style={styles.row}>
        <RatingStars value={0} />
        <Text variant="caption" tone="fg3" numberOfLines={1} style={styles.shrink}>
          {t('noReviews')}
        </Text>
      </View>
    );
  }

  const average = formatRating(rating.average, locale !== 'en');
  const reviews = t('reviews', { count: rating.count });
  return (
    <View style={styles.row} accessible accessibilityLabel={`${t('ratingLabel', { rating: average })}, ${reviews}`}>
      <RatingStars value={rating.average} />
      <Text variant="caption" weight="semibold" tabular>
        {average}
      </Text>
      <Text variant="caption" tone="fg3" numberOfLines={1} style={styles.shrink}>
        ({reviews})
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[1.5] },
  shrink: { flexShrink: 1 },
});
