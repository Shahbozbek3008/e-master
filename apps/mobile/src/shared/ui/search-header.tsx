import { useCallback, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { motion, useColors } from '@/shared/theme';
import { Text } from './text';

const BAR = 56;
const FIELD = 38;
const GAP = 10;
const EXPANDED = BAR + FIELD + GAP;
const COLLAPSE_AT = 12;
const EDGE = 16;

export function useSearchHeader() {
  const insets = useSafeAreaInsets();
  const progress = useSharedValue(0);
  const collapsed = useRef(false);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const next = event.nativeEvent.contentOffset.y > COLLAPSE_AT;
      if (next === collapsed.current) return;
      collapsed.current = next;
      progress.set(withTiming(next ? 1 : 0, { duration: motion.base }));
    },
    [progress],
  );

  return { progress, onScroll, inset: insets.top + EXPANDED };
}

type SearchHeaderProps = { title: string; right?: ReactNode; children: ReactNode; progress: SharedValue<number> };

export function SearchHeader({ title, right, children, progress }: SearchHeaderProps) {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const [titleWidth, setTitleWidth] = useState(0);
  const [rightWidth, setRightWidth] = useState(0);

  const box = useAnimatedStyle(() => ({ height: interpolate(progress.value, [0, 1], [EXPANDED, BAR]) }));
  const field = useAnimatedStyle(() => ({
    top: interpolate(progress.value, [0, 1], [BAR, (BAR - FIELD) / 2]),
    left: interpolate(progress.value, [0, 1], [EDGE, EDGE + titleWidth + 12]),
    right: interpolate(progress.value, [0, 1], [EDGE, rightWidth + 12]),
  }));
  const divider = useAnimatedStyle(() => ({ opacity: progress.value }));

  return (
    <View style={[styles.root, { paddingTop: insets.top, backgroundColor: colors.bg }]}>
      <Animated.View style={box}>
        <View style={styles.bar}>
          <Text
            variant="title"
            weight="semibold"
            numberOfLines={1}
            accessibilityRole="header"
            onLayout={(event) => setTitleWidth(event.nativeEvent.layout.width)}
            style={styles.title}
          >
            {title}
          </Text>
          <View style={styles.spacer} />
          <View onLayout={(event) => setRightWidth(event.nativeEvent.layout.width)}>{right}</View>
        </View>
        <Animated.View style={[styles.field, field]}>{children}</Animated.View>
      </Animated.View>
      <Animated.View style={[styles.divider, { backgroundColor: colors.line }, divider]} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1 },
  bar: { height: BAR, flexDirection: 'row', alignItems: 'center', paddingLeft: EDGE, paddingRight: 8 },
  title: { fontSize: 17 },
  spacer: { flex: 1 },
  field: { position: 'absolute', height: FIELD },
  divider: { position: 'absolute', left: 0, right: 0, bottom: 0, height: StyleSheet.hairlineWidth },
});
