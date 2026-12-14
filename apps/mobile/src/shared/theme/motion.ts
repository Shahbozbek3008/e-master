import { Easing, ReduceMotion } from 'react-native-reanimated';

export const motion = {
  fast: 150,
  base: 250,
  slow: 400,
  emphasis: 600,
  pressScale: 0.97,
  listStagger: 40,
  listStaggerMax: 8,
  toast: 2600,
  sheetSpring: { damping: 20, stiffness: 220 },
} as const;

export const ease = {
  standard: Easing.bezier(0.2, 0, 0, 1),
  decelerate: Easing.bezier(0, 0, 0, 1),
  accelerate: Easing.bezier(0.3, 0, 1, 1),
};

export const spring = {
  press: { damping: 18, stiffness: 420, mass: 0.6, reduceMotion: ReduceMotion.System },
  snappy: { damping: 20, stiffness: 260, reduceMotion: ReduceMotion.System },
  gentle: { damping: 18, stiffness: 140, reduceMotion: ReduceMotion.System },
} as const;
