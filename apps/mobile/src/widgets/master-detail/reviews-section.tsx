import type { MasterDetail } from '@e-master/api';
import { router } from 'expo-router';
import { Info, PenLine } from 'lucide-react-native';
import { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { RatingSummary, ReviewItem, useMasterReviews } from '@/entities/master';
import { useRequireAuth, useViewer } from '@/entities/session';
import { icon, radius, space, surface, useColors } from '@/shared/theme';
import { Button, Section, Skeleton, Text } from '@/shared/ui';

const PREVIEW = 3;

type ReviewsSectionProps = { master: MasterDetail; now: number; onWrite: () => void };

/** Rating tally, the latest reviews and the one action the viewer may take about reviewing. */
export function ReviewsSection({ master, now, onWrite }: ReviewsSectionProps) {
  const t = useTranslations('app.reviews');
  const colors = useColors();
  const viewer = useViewer();
  const requireAuth = useRequireAuth();
  const reviews = useMasterReviews(master.id, viewer?.id ?? null);
  const page = reviews.data?.pages[0];
  const latest = page?.items.slice(0, PREVIEW) ?? [];
  const total = page?.total ?? 0;
  const access = master.reviewAccess;
  const mine = master.myReview ?? null;

  const action =
    access === 'ALLOWED' ? (
      <Button label={mine ? t('edit') : t('write')} variant="secondary" compact icon={<PenLine size={icon.size.sm} color={colors.fg} />} onPress={onWrite} style={styles.action} />
    ) : access === 'SIGN_IN' ? (
      <Button label={t('signIn')} variant="secondary" compact onPress={() => requireAuth('review')} style={styles.action} />
    ) : access === 'CONTACT_FIRST' ? (
      <View style={styles.hint}>
        <Info size={icon.size.sm} color={colors.fg3} style={styles.hintIcon} />
        <Text variant="footnote" tone="fg3" style={styles.hintText}>
          {t('contactFirst')}
        </Text>
      </View>
    ) : null;

  let body;
  if (reviews.isPending) {
    body = <Skeleton height={112} radius={radius.xxl} />;
  } else if (!page || reviews.isError) {
    body = null;
  } else if (total === 0) {
    body = (
      <View style={styles.empty}>
        <Text variant="callout" weight="semibold">
          {t('empty')}
        </Text>
        {access !== 'NOT_CLIENT' && access !== 'OWN_PROFILE' && (
          <Text variant="footnote" tone="fg3">
            {t('emptyText')}
          </Text>
        )}
      </View>
    );
  } else {
    body = (
      <>
        <View style={[styles.summary, surface(colors)]}>
          <RatingSummary breakdown={page.breakdown} />
        </View>
        <View style={styles.list}>
          {latest.map((review, index) => (
            <Fragment key={review.id}>
              {index > 0 && <View style={[styles.separator, { backgroundColor: colors.line }]} />}
              <ReviewItem review={review} now={now} />
            </Fragment>
          ))}
        </View>
        {total > PREVIEW && (
          <Button label={t('all', { count: total })} variant="secondary" compact onPress={() => router.push(`/masters/${master.id}/reviews`)} style={styles.action} />
        )}
      </>
    );
  }

  return (
    <Section title={t('title')}>
      <View style={styles.content}>
        {body}
        {action}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  content: { gap: space[3] },
  summary: { borderRadius: radius.xxl, padding: space[4] },
  list: { gap: space[3], paddingTop: space[1] },
  separator: { height: StyleSheet.hairlineWidth },
  empty: { gap: space[1] },
  action: { alignSelf: 'flex-start' },
  hint: { flexDirection: 'row', gap: space[2] },
  hintIcon: { marginTop: space[0.5] },
  hintText: { flex: 1 },
});
