import type { MyJob } from '@e-master/api';
import { MoreHorizontal } from 'lucide-react-native';
import { View } from 'react-native';
import { useTranslations } from 'use-intl';
import { useDistrictLabel } from '@/entities/district';
import { useRelativeTime } from '@/shared/i18n';
import { icon, makeStyles, space, useColors } from '@/shared/theme';
import { Card, IconButton, Text } from '@/shared/ui';
import { JobStatusBadge } from './status-badge';

const DAY = 86_400_000;

type MyJobCardProps = { job: MyJob; now: number; onPress: (job: MyJob) => void; onActions: (job: MyJob) => void };

export function MyJobCard({ job, now, onPress, onActions }: MyJobCardProps) {
  const t = useTranslations();
  const districtLabel = useDistrictLabel();
  const ago = useRelativeTime();
  const colors = useColors();
  const styles = useStyles();
  const daysLeft = Math.max(0, Math.ceil((Date.parse(job.expiresAt) - now) / DAY));

  return (
    <Card onPress={() => onPress(job)} padded accessibilityLabel={job.title}>
      <View style={styles.head}>
        <JobStatusBadge status={job.status} />
        <IconButton label={t('profile.actions')} onPress={() => onActions(job)}>
          <MoreHorizontal size={icon.size.lg} color={colors.fg2} />
        </IconButton>
      </View>
      <Text variant="title" weight="semibold" numberOfLines={2}>
        {job.title}
      </Text>
      <Text variant="footnote" tone="fg2">
        {districtLabel(job.district)} · {ago(job.createdAt, now)}
      </Text>
      {job.status === 'ACTIVE' && (
        <Text variant="footnote" tone="fg3">
          {t('app.myJobs.expiresIn', { count: daysLeft })}
        </Text>
      )}
      {job.rejection && (
        <Text variant="footnote" tone="bad">
          {t('app.myJobs.rejected')} {t(`rejectReasons.${job.rejection.reason}`)}
          {job.rejection.comment ? ` — ${job.rejection.comment}` : ''}
        </Text>
      )}
    </Card>
  );
}

const useStyles = makeStyles(() => ({
  head: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const, marginTop: -space[1.5], marginBottom: space[1] },
}));
