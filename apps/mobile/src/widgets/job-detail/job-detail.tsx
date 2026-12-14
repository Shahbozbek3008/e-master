import { APPROXIMATE_RADIUS_METERS, type JobDetail } from '@e-master/api';
import { router, Stack } from 'expo-router';
import { Flag, Navigation, Pencil, Share2 } from 'lucide-react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Circle, Marker } from 'react-native-maps';
import { useTranslations } from 'use-intl';
import { useDistrictLabel } from '@/entities/district';
import { JobStatusBadge } from '@/entities/job';
import { useRequireAuth, useSession } from '@/entities/session';
import { ContactBar } from '@/features/contact';
import { useDirections } from '@/features/directions';
import { ReportSheet } from '@/features/report';
import { useShare } from '@/features/share';
import { useRelativeTime } from '@/shared/i18n';
import { openGallery } from '@/shared/lib/open-gallery';
import { useNow } from '@/shared/lib/use-now';
import { radius, space, useColors } from '@/shared/theme';
import { BOTTOM_BAR_HEIGHT, Button, Card, IconButton, Map, MediaPager, regionAround, Section, Text, useSheet } from '@/shared/ui';

const PAGER_HEIGHT = 260;
const MAP_HEIGHT = 180;
const MAP_KM = 2.5;

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fact}>
      <Text variant="caption" tone="fg3">
        {label}
      </Text>
      <Text variant="callout" weight="semibold" numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

export function JobDetailView({ job }: { job: JobDetail }) {
  const t = useTranslations();
  const districtLabel = useDistrictLabel();
  const colors = useColors();
  const now = useNow();
  const ago = useRelativeTime();
  const share = useShare();
  const directions = useDirections();
  const requireAuth = useRequireAuth();
  const guest = useSession((state) => state.status !== 'authed');
  const reportSheet = useSheet();
  const point = { latitude: job.location.lat, longitude: job.location.lng };

  const facts = [
    { label: t('job.district'), value: districtLabel(job.district) },
    { label: t('job.budget'), value: job.budget ?? t('common.negotiable') },
    job.area && { label: t('job.area'), value: job.area },
    job.start && { label: t('job.start'), value: job.start },
  ].filter((fact): fact is { label: string; value: string } => !!fact);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <Stack.Screen
        options={{
          title: t(`categories.${job.category}`),
          headerRight: () => (
            <IconButton label={t('app.share.action')} onPress={() => share.job(job)}>
              <Share2 size={20} color={colors.accentText} />
            </IconButton>
          ),
        }}
      />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ paddingBottom: (job.isOwner ? 0 : BOTTOM_BAR_HEIGHT) + 48 }}>
        {job.media.length > 0 && <MediaPager media={job.media} height={PAGER_HEIGHT} onOpen={(index) => openGallery(job.media, index)} openLabel={t('app.gallery.open')} />}
        <View style={styles.body}>
          <View style={styles.head}>
            <Text variant="footnote" tone="fg3">
              {t(`categories.${job.category}`)} · {ago(job.createdAt, now)}
            </Text>
            <Text variant="h2" accessibilityRole="header">
              {job.title}
            </Text>
            {job.isOwner && job.status !== 'ACTIVE' && <JobStatusBadge status={job.status} />}
          </View>

          <View style={[styles.facts, { borderColor: colors.line, backgroundColor: colors.s1 }]}>
            {facts.map((fact) => (
              <Fact key={fact.label} {...fact} />
            ))}
          </View>

          {job.description && (
            <Section title={t('job.whatToDo')}>
              <Text variant="bodyLarge" tone="fg2">
                {job.description}
              </Text>
            </Section>
          )}

          <Section title={job.approximate ? t('jobs.approximateArea') : t('job.addressExact')}>
            <View style={[styles.map, { borderColor: colors.line }]}>
              <Map style={StyleSheet.absoluteFill} initialRegion={regionAround(job.location, MAP_KM)} scrollEnabled={false} zoomEnabled={false} showsUserLocation={false}>
                {job.approximate ? (
                  <Circle center={point} radius={APPROXIMATE_RADIUS_METERS} strokeColor={colors.accent} strokeWidth={1} fillColor={colors.accentSoft} />
                ) : (
                  <Marker coordinate={point} pinColor={colors.accent} />
                )}
              </Map>
            </View>
            <Text variant="body" tone={job.address ? 'fg' : 'fg3'}>
              {job.address ?? (job.approximate ? t('job.addressHidden') : t('app.jobs.approximateAddress', { district: districtLabel(job.district) }))}
            </Text>
            {!job.approximate && (
              <Button label={t('job.directions')} variant="secondary" compact icon={<Navigation size={16} color={colors.fg} />} onPress={() => void directions(job.location)} style={styles.inline} />
            )}
          </Section>

          {job.ownerName && (
            <Section title={t('job.owner')}>
              <Text variant="bodyLarge">{job.ownerName}</Text>
            </Section>
          )}

          {job.isOwner ? (
            <Card padded>
              <Text variant="callout" weight="semibold">
                {t('job.ownerActions')}
              </Text>
              <Button label={t('job.edit')} variant="secondary" compact icon={<Pencil size={16} color={colors.fg} />} onPress={() => router.push(`/job/${job.id}/edit`)} style={styles.ownerButton} />
            </Card>
          ) : (
            <Button label={t('job.report')} variant="ghost" compact icon={<Flag size={16} color={colors.fg2} />} onPress={() => requireAuth('report', () => reportSheet.current?.open())} style={styles.report} />
          )}
        </View>
      </ScrollView>
      {!job.isOwner && (
        <ContactBar
          caption={t('app.contact.budget')}
          value={job.budget ?? t('common.negotiable')}
          contact={job.contact}
          locked={guest}
          revealLabel={t('job.reveal')}
          onReveal={() => requireAuth('reveal-address')}
        />
      )}
      <ReportSheet ref={reportSheet} target={{ type: 'JOB', id: job.id, name: job.title }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  body: { padding: space[4], gap: space[6] },
  head: { gap: space[1.5] },
  facts: { flexDirection: 'row', flexWrap: 'wrap', borderRadius: radius.xxl, borderWidth: 1, paddingVertical: space[1.5] },
  fact: { width: '50%', paddingHorizontal: space[3.5], paddingVertical: space[2], gap: space[0.5] },
  map: { height: MAP_HEIGHT, borderRadius: radius.xxl, borderWidth: 1, overflow: 'hidden' },
  inline: { alignSelf: 'flex-start' },
  ownerButton: { alignSelf: 'flex-start', marginTop: space[2.5] },
  report: { alignSelf: 'flex-start', marginLeft: -space[3] },
});
