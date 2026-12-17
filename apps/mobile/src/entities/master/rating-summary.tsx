import { formatRating, REVIEW_SCORES, type ReviewScore } from '@e-master/api';
import { Star } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useLocale, useTranslations } from 'use-intl';
import { icon, makeStyles, radius, space, useColors } from '@/shared/theme';
import { RatingStars, Text } from '@/shared/ui';

type RatingSummaryProps = { breakdown: Record<ReviewScore, number> };

const BAR_HEIGHT = 6;

/** The ledger's tally: the average, the total and how many reviews gave each score, 5 to 1. */
export function RatingSummary({ breakdown }: RatingSummaryProps) {
  const t = useTranslations();
  const locale = useLocale();
  const colors = useColors();
  const styles = useStyles();
  const total = REVIEW_SCORES.reduce((sum, score) => sum + breakdown[score], 0);
  const average = total ? REVIEW_SCORES.reduce((sum, score) => sum + score * breakdown[score], 0) / total : 0;
  const shown = formatRating(Math.round(average * 10) / 10, locale !== 'en');

  return (
    <View style={styles.row}>
      <View style={styles.total} accessible accessibilityLabel={`${t('masters.ratingLabel', { rating: shown })}, ${t('masters.reviews', { count: total })}`}>
        <Text variant="h1" tabular>
          {shown}
        </Text>
        <RatingStars value={average} size={icon.size.sm} />
        <Text variant="caption" tone="fg3" tabular>
          {t('masters.reviews', { count: total })}
        </Text>
      </View>
      <View style={styles.bars}>
        {[...REVIEW_SCORES].reverse().map((score) => {
          const count = breakdown[score];
          return (
            <View key={score} style={styles.bar} accessible accessibilityLabel={t('app.reviews.breakdownLabel', { score, count })}>
              <Text variant="caption" tone="fg2" tabular style={styles.score}>
                {score}
              </Text>
              <Star size={icon.size.xs} color={colors.fg3} fill={colors.fg3} />
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${total ? (count / total) * 100 : 0}%` }]} />
              </View>
              <Text variant="caption" tone="fg3" tabular style={styles.count}>
                {count}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const useStyles = makeStyles((colors) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: space[5] },
    total: { alignItems: 'center', gap: space[1], minWidth: 88 },
    bars: { flex: 1, gap: space[1] },
    bar: { flexDirection: 'row', alignItems: 'center', gap: space[1.5] },
    score: { width: 10, textAlign: 'right' },
    track: { flex: 1, height: BAR_HEIGHT, borderRadius: radius.pill, backgroundColor: colors.s3, overflow: 'hidden' },
    fill: { height: '100%', borderRadius: radius.pill, backgroundColor: colors.accent },
    count: { minWidth: 20, textAlign: 'right' },
  }),
);
