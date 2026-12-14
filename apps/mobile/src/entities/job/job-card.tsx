import { shortBudget, type JobSummary } from '@e-master/api';
import { memo } from 'react';
import { View } from 'react-native';
import { useTranslations } from 'use-intl';
import { CategoryIcon } from '@/entities/category';
import { useDistrictLabel } from '@/entities/district';
import { useRelativeTime } from '@/shared/i18n';
import { makeStyles, media, radius, space, useColors } from '@/shared/theme';
import { MediaImage, Tap, Text } from '@/shared/ui';

const THUMB = 88;

type JobCardProps = { job: JobSummary; now: number; onPress: (id: string) => void; selected?: boolean };

export const JobCard = memo(function JobCard({ job, now, onPress, selected }: JobCardProps) {
  const t = useTranslations();
  const districtLabel = useDistrictLabel();
  const ago = useRelativeTime();
  const colors = useColors();
  const styles = useStyles();
  const budget = shortBudget(job.budget);

  return (
    <Tap accessibilityRole="button" feedback="scale" onPress={() => onPress(job.id)} style={[styles.card, selected && styles.selected]}>
      <View style={styles.thumb}>
        {job.cover ? (
          <MediaImage source={{ uri: job.cover.posterUrl ?? job.cover.url }} style={styles.cover} />
        ) : (
          <CategoryIcon category={job.category} color={colors.fg3} size={28} />
        )}
        {job.photoCount > 0 && (
          <View style={styles.count}>
            <Text variant="micro" style={styles.countText} tabular>
              {t('common.photos', { count: job.photoCount })}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.body}>
        <View style={styles.top}>
          <Text variant="caption" weight="semibold" tone="accent" numberOfLines={1} style={styles.grow}>
            {t(`categories.${job.category}`)}
          </Text>
          <Text variant="caption" tone="fg3" numberOfLines={1}>
            {ago(job.createdAt, now)}
          </Text>
        </View>
        <Text variant="body" weight="semibold" numberOfLines={2} style={styles.title}>
          {job.title}
        </Text>
        <View style={styles.meta}>
          <Text variant="footnote" tone="fg2" numberOfLines={1} style={styles.district}>
            {districtLabel(job.district)}
          </Text>
          <Text variant="footnote" tone="fg3">
            ·
          </Text>
          <Text variant="footnote" weight="semibold" numberOfLines={1} tabular style={styles.budget}>
            {budget ? t('common.currency', { amount: budget }) : t('common.negotiable')}
          </Text>
        </View>
      </View>
    </Tap>
  );
});

const useStyles = makeStyles((colors) => ({
  card: { flexDirection: 'row' as const, gap: space[3], padding: space[2.5], borderRadius: radius.xxl, backgroundColor: colors.s1, borderWidth: 1, borderColor: colors.line },
  selected: { borderColor: colors.accent },
  thumb: { width: THUMB, height: THUMB, borderRadius: radius.lg, overflow: 'hidden' as const, backgroundColor: colors.s3, alignItems: 'center' as const, justifyContent: 'center' as const },
  cover: { position: 'absolute' as const, top: 0, left: 0, right: 0, bottom: 0 },
  count: { position: 'absolute' as const, left: space[1], bottom: space[1], height: 20, paddingHorizontal: space[1.5], borderRadius: radius.xs, justifyContent: 'center' as const, backgroundColor: media.scrim },
  countText: { color: media.fg },
  body: { flex: 1, gap: space[1], paddingTop: 1 },
  top: { flexDirection: 'row' as const, gap: space[2] },
  grow: { flex: 1 },
  title: { lineHeight: 20 },
  meta: { flexDirection: 'row' as const, gap: space[1.5], marginTop: 'auto' as const, alignItems: 'center' as const },
  district: { flexShrink: 1 },
  budget: { flexShrink: 0 },
}));
