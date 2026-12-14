import type { ReactNode } from 'react';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ease, motion } from '@/shared/theme';

type StaggerProps = { index: number; children: ReactNode };

export function Stagger({ index, children }: StaggerProps) {
  if (index >= motion.listStaggerMax) return children;
  return <Animated.View entering={FadeInDown.delay(index * motion.listStagger).duration(motion.slow).easing(ease.decelerate)}>{children}</Animated.View>;
}
