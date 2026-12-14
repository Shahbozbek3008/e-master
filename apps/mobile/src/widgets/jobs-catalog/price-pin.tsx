import { shortBudget, type JobSummary } from '@e-master/api';
import { memo, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Marker } from 'react-native-maps';
import { radius, space, useColors } from '@/shared/theme';
import { Text } from '@/shared/ui';

const REDRAW_MS = 300;

type PricePinProps = { job: JobSummary; selected: boolean; fallback: string; onPress: (id: string) => void };

export const PricePin = memo(function PricePin({ job, selected, fallback, onPress }: PricePinProps) {
  const colors = useColors();
  const [tracking, setTracking] = useState(true);
  useEffect(() => {
    setTracking(true);
    const timer = setTimeout(() => setTracking(false), REDRAW_MS);
    return () => clearTimeout(timer);
  }, [selected, colors]);
  return (
    <Marker
      coordinate={{ latitude: job.location.lat, longitude: job.location.lng }}
      onPress={(event) => {
        event.stopPropagation();
        onPress(job.id);
      }}
      tracksViewChanges={tracking}
      anchor={{ x: 0.5, y: 1 }}
      zIndex={selected ? 2 : 1}
    >
      <View style={styles.wrap}>
        <View style={[styles.pill, { backgroundColor: selected ? colors.accent : colors.s1, borderColor: selected ? colors.accent : colors.line2 }]}>
          <Text variant="caption" weight="semibold" style={{ color: selected ? colors.onAccent : colors.fg }} numberOfLines={1} tabular>
            {shortBudget(job.budget) ?? fallback}
          </Text>
        </View>
        <View style={[styles.tip, { borderTopColor: selected ? colors.accent : colors.s1 }]} />
      </View>
    </Marker>
  );
});

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  pill: { maxWidth: 120, paddingHorizontal: space[2.5], height: 26, borderRadius: radius.pill, borderWidth: 1, justifyContent: 'center' },
  tip: { width: 0, height: 0, borderLeftWidth: 5, borderRightWidth: 5, borderTopWidth: 6, borderLeftColor: 'transparent', borderRightColor: 'transparent', marginTop: -1 },
});
