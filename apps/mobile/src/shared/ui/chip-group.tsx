import { StyleSheet, View } from 'react-native';
import { space } from '@/shared/theme';
import { Chip } from './chip';
import { Text } from './text';

type ChipGroupProps<T extends string> = {
  label?: string;
  options: { value: T; label: string }[];
  value: T[];
  onChange: (value: T[]) => void;
  error?: string;
};

export function ChipGroup<T extends string>({ label, options, value, onChange, error }: ChipGroupProps<T>) {
  const toggle = (item: T) => onChange(value.includes(item) ? value.filter((entry) => entry !== item) : options.map((option) => option.value).filter((entry) => entry === item || value.includes(entry)));
  return (
    <View style={styles.wrap}>
      {label && (
        <Text variant="label" tone="fg2">
          {label}
        </Text>
      )}
      <View style={styles.row}>
        {options.map((option) => (
          <Chip key={option.value} label={option.label} checkable selected={value.includes(option.value)} onPress={() => toggle(option.value)} />
        ))}
      </View>
      {error && (
        <Text variant="caption" tone="bad" accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space[2] },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
});
