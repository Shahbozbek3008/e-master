import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { haptics } from '@/shared/lib/haptics';
import { elevation, media, motion, touchSlop, useColors } from '@/shared/theme';
import { Tap } from './tap';

const WIDTH = 51;
const HEIGHT = 31;
const PADDING = 2;
const KNOB = HEIGHT - PADDING * 2;
const TRAVEL = WIDTH - KNOB - PADDING * 2;

type SwitchProps = { value: boolean; onChange: (value: boolean) => void; label: string; disabled?: boolean };

export function Switch({ value, onChange, label, disabled }: SwitchProps) {
  const colors = useColors();
  const progress = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    progress.set(withTiming(value ? 1 : 0, { duration: motion.fast }));
  }, [value, progress]);

  const track = useAnimatedStyle(() => ({ backgroundColor: interpolateColor(progress.value, [0, 1], [colors.s3, colors.ok]) }));
  const knob = useAnimatedStyle(() => ({ transform: [{ translateX: progress.value * TRAVEL }] }));

  return (
    <Tap
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      feedback="none"
      hitSlop={touchSlop(HEIGHT, WIDTH)}
      onPress={() => {
        haptics.selection();
        onChange(!value);
      }}
      style={disabled && styles.disabled}
    >
      <Animated.View style={[styles.track, track]}>
        <Animated.View style={[styles.knob, knob]} />
      </Animated.View>
    </Tap>
  );
}

const styles = StyleSheet.create({
  track: { width: WIDTH, height: HEIGHT, borderRadius: HEIGHT / 2, padding: PADDING },
  knob: { width: KNOB, height: KNOB, borderRadius: KNOB / 2, backgroundColor: media.fg, boxShadow: elevation.knob },
  disabled: { opacity: 0.4 },
});
