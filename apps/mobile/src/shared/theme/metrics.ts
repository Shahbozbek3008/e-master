import { Platform } from 'react-native';

export const isIOS = Platform.OS === 'ios';

export const space = { 1: 4, 1.5: 6, 2: 8, 2.5: 10, 3: 12, 4: 16, 5: 20, 6: 24, 7: 28, 8: 32 } as const;

export const size = {
  touch: isIOS ? 44 : 48,
  button: { height: isIOS ? 50 : 48, radius: isIOS ? 14 : 999 },
  buttonSmall: { height: 36, radius: isIOS ? 10 : 999 },
  input: { height: isIOS ? 46 : 52, radius: 12 },
  card: { radius: isIOS ? 14 : 16 },
  sheet: { radius: isIOS ? 14 : 28 },
  control: { height: 46, radius: 12 },
  screenPadding: 16,
  icon: isIOS ? 22 : 24,
  tabIcon: isIOS ? 25 : 24,
  hairline: 1,
} as const;

export const motion = {
  fast: 150,
  base: 250,
  slow: 400,
  listStagger: 30,
  listStaggerMax: 8,
  toast: 2600,
  sheetSpring: { damping: 20, stiffness: 220 },
} as const;
