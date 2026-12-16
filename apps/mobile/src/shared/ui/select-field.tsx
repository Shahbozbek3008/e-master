import { ChevronDown } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { icon as iconToken, size, space, useColors } from '@/shared/theme';
import { Tap } from './tap';
import { Text } from './text';

type SelectFieldProps = { label: string; value: string | null; placeholder: string; icon?: ReactNode; error?: string; onPress: () => void };

export function SelectField({ label, value, placeholder, icon, error, onPress }: SelectFieldProps) {
  const colors = useColors();
  return (
    <View style={styles.wrap}>
      <Text variant="label" tone="fg2">
        {label}
      </Text>
      <Tap
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value ?? placeholder}`}
        onPress={onPress}
        style={[styles.box, { borderColor: error ? colors.bad : colors.line2, backgroundColor: colors.s1 }]}
      >
        {icon}
        <Text variant="bodyLarge" tone={value ? 'fg' : 'fg3'} numberOfLines={1} style={styles.value}>
          {value ?? placeholder}
        </Text>
        <ChevronDown size={iconToken.size.md} color={colors.fg3} />
      </Tap>
      {error && (
        <Text variant="caption" tone="bad" accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space[1.5] },
  box: { height: size.input.height, borderWidth: 1, borderRadius: size.input.radius, paddingHorizontal: space[3.5], flexDirection: 'row', alignItems: 'center', gap: space[2.5], overflow: 'hidden' },
  value: { flex: 1 },
});
