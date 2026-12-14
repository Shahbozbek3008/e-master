import { BlurView } from 'expo-blur';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { isIOS, space, useTheme } from '@/shared/theme';

export function BottomBar({ children }: { children: ReactNode }) {
  const { colors, scheme } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { borderTopColor: colors.line2, paddingBottom: Math.max(insets.bottom, 12) }]}>
      {isIOS ? (
        <BlurView intensity={60} tint={scheme === 'dark' ? 'systemChromeMaterialDark' : 'systemChromeMaterialLight'} style={StyleSheet.absoluteFill} />
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.s1 }]} />
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: space[3], paddingHorizontal: space[4], borderTopWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  content: { flexDirection: 'row', alignItems: 'center', gap: space[2.5] },
});

export const BOTTOM_BAR_HEIGHT = 74;
