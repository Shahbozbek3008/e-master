import { useEffect, type ReactNode } from 'react';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { ease, motion } from '@/shared/theme';

const OFFSET = 12;

type StaggerProps = { index: number; children: ReactNode };

export function Stagger({ index, children }: StaggerProps) {
  const reduced = useReducedMotion();
  const animate = index < motion.listStaggerMax && !reduced;
  const progress = useSharedValue(animate ? 0 : 1);

  useEffect(() => {
    if (progress.get() === 1) return;
    progress.set(withDelay(index * motion.listStagger, withTiming(1, { duration: motion.slow, easing: ease.decelerate })));
  }, [index, progress]);

  const style = useAnimatedStyle(() => ({ opacity: progress.get(), transform: [{ translateY: (1 - progress.get()) * OFFSET }] }));

  return <Animated.View style={style}>{children}</Animated.View>;
}
