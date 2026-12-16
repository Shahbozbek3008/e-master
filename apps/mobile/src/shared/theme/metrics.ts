import { Platform } from 'react-native';

export const isIOS = Platform.OS === 'ios';

export const space = { 0.5: 2, 1: 4, 1.5: 6, 2: 8, 2.5: 10, 3: 12, 3.5: 14, 4: 16, 5: 20, 6: 24, 7: 28, 8: 32, 10: 40, 12: 48 } as const;

export const radius = { xs: 4, sm: 6, md: 8, lg: 10, xl: 12, xxl: 14, sheet: 20, pill: 999 } as const;

export const size = {
  touch: isIOS ? 44 : 48,
  button: { height: 50, radius: radius.xxl },
  buttonSmall: { height: 36, radius: radius.lg },
  input: { height: 48, radius: radius.xl },
  card: { radius: radius.xxl },
  sheet: { radius: radius.sheet },
  control: { height: 46, radius: radius.xl },
  row: 48,
  screenPadding: space[4],
  hairline: 1,
} as const;

export const icon = {
  size: { xs: 14, sm: 16, md: 18, lg: 20, xl: 22, tab: 24, xxl: 28 },
  stroke: { regular: 1.6, strong: 2.2 },
} as const;

export const elevation = {
  raised: '0 1px 3px rgba(0,0,0,0.2)',
  knob: '0 1px 3px rgba(0,0,0,0.25)',
  floating: '0 10px 30px rgba(0,0,0,0.3)',
} as const;

/**
 * hitSlop that grows a control's touch area to the platform minimum (size.touch: 44 pt iOS, 48 dp Android)
 * without changing how it looks. Pass the control's visual height, and its width when it is narrow too.
 */
export function touchSlop(height: number, width: number = size.touch) {
  const vertical = Math.max(0, Math.ceil((size.touch - height) / 2));
  const horizontal = Math.max(0, Math.ceil((size.touch - width) / 2));
  return { top: vertical, bottom: vertical, left: horizontal, right: horizontal };
}

export const focusRing = (color: string) => `0 0 0 3px ${color}`;

