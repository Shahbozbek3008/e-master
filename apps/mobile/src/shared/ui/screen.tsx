import type { ReactNode } from 'react';
import { RefreshControl, ScrollView, StyleSheet, type ScrollViewProps, type StyleProp, type ViewStyle } from 'react-native';
import { space, useColors } from '@/shared/theme';

type ScreenProps = ScrollViewProps & {
  children: ReactNode;
  padded?: boolean;
  bottomInset?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
  contentStyle?: StyleProp<ViewStyle>;
};

export function Screen({ children, padded = true, bottomInset = 24, refreshing, onRefresh, contentStyle, ...props }: ScreenProps) {
  const colors = useColors();
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="interactive"
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={[padded && styles.padded, { paddingBottom: bottomInset }, contentStyle]}
      refreshControl={onRefresh ? <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} tintColor={colors.fg3} colors={[colors.accent]} progressBackgroundColor={colors.s1} /> : undefined}
      {...props}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ padded: { paddingHorizontal: space[4], paddingTop: space[2] } });
