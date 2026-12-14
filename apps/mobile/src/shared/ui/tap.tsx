import { useState, type ComponentProps } from 'react';
import { Pressable, type GestureResponderEvent, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { haptics } from '@/shared/lib/haptics';
import { isIOS, motion, spring, useColors } from '@/shared/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type TapFeedback = 'scale' | 'opacity' | 'none';

export type TapProps = Omit<PressableProps, 'style'> & {
  style?: StyleProp<ViewStyle> | ((state: { pressed: boolean }) => StyleProp<ViewStyle>);
  feedback?: TapFeedback;
  haptic?: boolean;
  rippleColor?: string;
  borderless?: boolean;
  ref?: ComponentProps<typeof Pressable>['ref'];
};

export function Tap({ ref, style, feedback = 'opacity', haptic, rippleColor, borderless, disabled, onPressIn, onPressOut, onPress, ...props }: TapProps) {
  const colors = useColors();
  const [pressed, setPressed] = useState(false);
  const scale = useSharedValue(1);
  const scaled = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const ripple = feedback === 'none' || (feedback === 'scale' && borderless) ? undefined : { color: rippleColor ?? colors.accentSoft, borderless, foreground: true };

  const pressIn = (event: GestureResponderEvent) => {
    setPressed(true);
    if (feedback === 'scale') scale.set(withSpring(motion.pressScale, spring.press));
    onPressIn?.(event);
  };
  const pressOut = (event: GestureResponderEvent) => {
    setPressed(false);
    if (feedback === 'scale') scale.set(withSpring(1, spring.press));
    onPressOut?.(event);
  };
  const press = (event: GestureResponderEvent) => {
    if (haptic) haptics.light();
    onPress?.(event);
  };

  return (
    <AnimatedPressable
      ref={ref}
      disabled={disabled}
      android_ripple={ripple}
      onPressIn={pressIn}
      onPressOut={pressOut}
      onPress={onPress ? press : undefined}
      style={[
        typeof style === 'function' ? style({ pressed }) : style,
        feedback === 'scale' && scaled,
        isIOS && feedback === 'opacity' && pressed && { opacity: 0.7 },
        disabled && { opacity: 0.4 },
      ]}
      {...props}
    />
  );
}
