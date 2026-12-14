import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View, type DimensionValue, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { space, useColors } from '@/shared/theme';

const SHIMMER_MS = 1400;

type SkeletonProps = { width?: DimensionValue; height: number; radius?: number; style?: StyleProp<ViewStyle> };

export function Skeleton({ width = '100%', height, radius = 8, style }: SkeletonProps) {
  const colors = useColors();
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withRepeat(withTiming(1, { duration: SHIMMER_MS, easing: Easing.inOut(Easing.quad), reduceMotion: ReduceMotion.System }), -1, true);
  }, [progress]);
  const pulse = useAnimatedStyle(() => ({ opacity: 0.55 + progress.value * 0.45 }));
  return <Animated.View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[{ width, height, borderRadius: radius, backgroundColor: colors.s3 }, pulse, style]} />;
}

export function SkeletonList({ count = 4, render }: { count?: number; render: (index: number) => ReactNode }) {
  return <View style={styles.list}>{Array.from({ length: count }, (_, index) => <View key={index}>{render(index)}</View>)}</View>;
}

const styles = StyleSheet.create({ list: { gap: space[2.5] } });
