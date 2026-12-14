import { APPROXIMATE_RADIUS_METERS, type JobSummary } from '@e-master/api';
import { LocateFixed, Lock } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Circle } from 'react-native-maps';
import { useTranslations } from 'use-intl';
import { regionCenter, regionSpanKm, useRegion } from '@/entities/district';
import { JobCard } from '@/entities/job';
import { useRequireAuth, useSession } from '@/entities/session';
import { useLocate } from '@/features/location';
import { useNow } from '@/shared/lib/use-now';
import { radius, size, space, useColors } from '@/shared/theme';
import { Map, regionAround, Tap, Text, type MapHandle } from '@/shared/ui';
import { PricePin } from './price-pin';

const LOCATE_KM = 4;

type JobsMapProps = { jobs: JobSummary[]; onOpen: (id: string) => void; bottomInset: number };

export function JobsMap({ jobs, onOpen, bottomInset }: JobsMapProps) {
  const t = useTranslations();
  const colors = useColors();
  const now = useNow();
  const map = useRef<MapHandle>(null);
  const guest = useSession((state) => state.status !== 'authed');
  const requireAuth = useRequireAuth();
  const { locate, busy } = useLocate();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const region = useRegion();

  useEffect(() => {
    map.current?.animateToRegion(regionAround(regionCenter(region), regionSpanKm(region)), 400);
  }, [region]);
  const selected = jobs.find((job) => job.id === selectedId) ?? null;
  const negotiable = t('common.negotiable');

  const locateMe = async () => {
    const point = await locate();
    if (point) map.current?.animateToRegion(regionAround(point, LOCATE_KM), 400);
  };

  return (
    <View style={styles.root}>
      <Map ref={map} style={StyleSheet.absoluteFill} initialRegion={regionAround(regionCenter(region), regionSpanKm(region))} onPress={() => setSelectedId(null)}>
        {jobs.map((job) =>
          job.approximate ? (
            <Circle
              key={`area-${job.id}`}
              center={{ latitude: job.location.lat, longitude: job.location.lng }}
              radius={APPROXIMATE_RADIUS_METERS}
              strokeColor={colors.accent}
              strokeWidth={1}
              fillColor={colors.accentSoft}
            />
          ) : null,
        )}
        {jobs.map((job) => (
          <PricePin key={job.id} job={job} selected={job.id === selectedId} fallback={negotiable} onPress={setSelectedId} />
        ))}
      </Map>
      {guest && (
        <Tap accessibilityRole="button" onPress={() => requireAuth('reveal-address')} style={[styles.notice, { backgroundColor: colors.s1, borderColor: colors.line2 }]}>
          <Lock size={14} color={colors.fg2} />
          <Text variant="footnote" tone="fg2">
            {t('app.jobs.guestNotice')}{' '}
            <Text variant="footnote" weight="semibold" tone="accent">
              {t('app.jobs.guestNoticeCta')}
            </Text>
          </Text>
        </Tap>
      )}
      <View style={[styles.bottom, { bottom: bottomInset + 12 }]} pointerEvents="box-none">
        <Tap
          accessibilityRole="button"
          accessibilityLabel={t('app.location.mine')}
          onPress={() => void locateMe()}
          disabled={busy}
          style={[styles.locate, { backgroundColor: colors.s1, borderColor: colors.line2 }]}
        >
          {busy ? <ActivityIndicator color={colors.fg2} /> : <LocateFixed size={20} color={colors.fg} />}
        </Tap>
        {selected && <JobCard job={selected} now={now} onPress={onOpen} selected />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  notice: { position: 'absolute', top: 10, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: space[1.5], paddingHorizontal: space[3], paddingVertical: space[2], borderRadius: radius.pill, borderWidth: 1 },
  bottom: { position: 'absolute', left: 12, right: 12, gap: space[2.5] },
  locate: { alignSelf: 'flex-end', width: size.touch, height: size.touch, borderRadius: radius.xl, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
