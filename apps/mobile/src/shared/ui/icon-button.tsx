import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { radius, size } from '@/shared/theme';
import { Tap } from './tap';

type IconButtonProps = {
  label: string;
  onPress: () => void;
  children: ReactNode;
  badge?: boolean;
  badgeColor?: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

export function IconButton({ label, onPress, children, badge, badgeColor, style, disabled }: IconButtonProps) {
  return (
    <Tap accessibilityRole="button" accessibilityLabel={label} onPress={onPress} disabled={disabled} feedback="scale" borderless hitSlop={4} style={[styles.base, style]}>
      {children}
      {badge && <View style={[styles.badge, { backgroundColor: badgeColor }]} />}
    </Tap>
  );
}

const styles = StyleSheet.create({
  base: { width: size.touch, height: size.touch, borderRadius: size.touch / 2, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: radius.pill },
});
