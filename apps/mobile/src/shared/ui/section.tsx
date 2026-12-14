import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { space } from '@/shared/theme';
import { Text } from './text';

type SectionProps = { title: string; aside?: string; children: ReactNode; style?: StyleProp<ViewStyle> };

export function Section({ title, aside, children, style }: SectionProps) {
  return (
    <View style={[styles.section, style]}>
      <View style={styles.head}>
        <Text variant="label" tone="fg2" accessibilityRole="header">
          {title}
        </Text>
        {aside && (
          <Text variant="caption" tone="fg3">
            {aside}
          </Text>
        )}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: space[2] },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: space[3] },
});
