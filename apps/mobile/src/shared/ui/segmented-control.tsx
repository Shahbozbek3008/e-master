import { StyleSheet, View } from 'react-native';
import { haptics } from '@/shared/lib/haptics';
import { elevation, radius, space, touchSlop, useColors } from '@/shared/theme';
import { Tap } from './tap';
import { Text } from './text';

export type Segment<T extends string> = { value: T; label: string };

type SegmentedControlProps<T extends string> = { segments: Segment<T>[]; value: T; onChange: (value: T) => void; label: string };

export function SegmentedControl<T extends string>({ segments, value, onChange, label }: SegmentedControlProps<T>) {
  const colors = useColors();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={[styles.track, { backgroundColor: colors.s3 }]}>
      {segments.map((segment) => {
        const selected = segment.value === value;
        return (
          <Tap
            key={segment.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            feedback="none"
            hitSlop={SEGMENT_SLOP}
            onPress={() => {
              if (selected) return;
              haptics.selection();
              onChange(segment.value);
            }}
            style={[styles.segment, selected && [styles.selected, { backgroundColor: colors.s1 }]]}
          >
            <Text variant="callout" weight={selected ? 'semibold' : 'medium'}>
              {segment.label}
            </Text>
          </Tap>
        );
      })}
    </View>
  );
}

const SEGMENT_HEIGHT = 30;
const SEGMENT_SLOP = touchSlop(SEGMENT_HEIGHT);

const styles = StyleSheet.create({
  track: { flexDirection: 'row', padding: space[0.5], gap: space[0.5], borderRadius: radius.lg },
  segment: { flex: 1, height: SEGMENT_HEIGHT, borderRadius: radius.lg - space[0.5], alignItems: 'center', justifyContent: 'center' },
  selected: { boxShadow: elevation.raised },
});
