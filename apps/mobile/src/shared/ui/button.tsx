import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { type Colors, size, space, touchSlop, useColors } from '@/shared/theme';
import { Tap } from './tap';
import { Text } from './text';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  compact?: boolean;
  icon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  block?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
};

const SKIN: Record<ButtonVariant, (colors: Colors) => { bg: string; fg: string; border: string }> = {
  primary: (colors) => ({ bg: colors.accent, fg: colors.onAccent, border: colors.accent }),
  secondary: (colors) => ({ bg: colors.s1, fg: colors.fg, border: colors.line2 }),
  ghost: (colors) => ({ bg: 'transparent', fg: colors.fg, border: 'transparent' }),
  destructive: (colors) => ({ bg: colors.badSoft, fg: colors.bad, border: colors.badSoft }),
};

export function Button({ label, onPress, variant = 'primary', compact, icon, loading, disabled, block, style, accessibilityHint }: ButtonProps) {
  const colors = useColors();
  const skin = SKIN[variant](colors);
  const metrics = compact ? size.buttonSmall : size.button;
  return (
    <Tap
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      feedback="scale"
      haptic
      hitSlop={compact ? COMPACT_SLOP : undefined}
      onPress={onPress}
      style={[
        styles.base,
        { height: metrics.height, borderRadius: metrics.radius, backgroundColor: skin.bg, borderColor: skin.border, paddingHorizontal: compact ? 14 : 20 },
        block && styles.block,
        style,
      ]}
    >
      <View style={[styles.content, loading && styles.hidden]}>
        {icon}
        <Text variant={compact ? 'callout' : 'bodyLarge'} weight="semibold" style={{ color: skin.fg }} numberOfLines={1}>
          {label}
        </Text>
      </View>
      {loading && <ActivityIndicator color={skin.fg} style={StyleSheet.absoluteFill} />}
    </Tap>
  );
}

const COMPACT_SLOP = touchSlop(size.buttonSmall.height);

const styles = StyleSheet.create({
  base: { borderWidth: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  block: { alignSelf: 'stretch' },
  content: { flexDirection: 'row', alignItems: 'center', gap: space[2] },
  hidden: { opacity: 0 },
});
