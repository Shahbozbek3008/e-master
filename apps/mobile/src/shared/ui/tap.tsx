import type { ComponentProps } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { isIOS, useColors } from '@/shared/theme';

export type TapProps = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle> | ((state: { pressed: boolean }) => StyleProp<ViewStyle>);
  feedback?: 'opacity' | 'none';
  rippleColor?: string;
  borderless?: boolean;
  ref?: ComponentProps<typeof Pressable>['ref'];
};

export function Tap({ ref, style, feedback = 'opacity', rippleColor, borderless, disabled, ...props }: TapProps) {
  const colors = useColors();
  return (
    <Pressable
      ref={ref}
      disabled={disabled}
      android_ripple={feedback === 'none' ? undefined : { color: rippleColor ?? colors.accentSoft, borderless, foreground: true }}
      style={(state) => [
        typeof style === 'function' ? style(state) : style,
        isIOS && feedback === 'opacity' && state.pressed && { opacity: 0.7 },
        disabled && { opacity: 0.4 },
      ]}
      {...props}
    />
  );
}
