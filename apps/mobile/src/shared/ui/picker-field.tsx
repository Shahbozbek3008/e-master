import { ChevronDown } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { size, useColors } from '@/shared/theme';
import { Tap } from './tap';
import { Text } from './text';

type PickerFieldProps = { caption: string; value: string; active?: boolean; onPress: () => void };

export function PickerField({ caption, value, active, onPress }: PickerFieldProps) {
  const colors = useColors();
  return (
    <Tap
      accessibilityRole="button"
      accessibilityLabel={`${caption}: ${value}`}
      onPress={onPress}
      style={[
        styles.field,
        { borderColor: active ? colors.accent : colors.line2, backgroundColor: active ? colors.accentSoft : colors.s1 },
      ]}
    >
      <View style={styles.text}>
        <Text variant="caption" tone="fg3" style={styles.caption} numberOfLines={1}>
          {caption}
        </Text>
        <Text variant="callout" weight="semibold" tone={active ? 'accent' : 'fg'} numberOfLines={1}>
          {value}
        </Text>
      </View>
      <ChevronDown size={16} color={colors.fg3} strokeWidth={1.8} />
    </Tap>
  );
}

const styles = StyleSheet.create({
  field: { flex: 1, minWidth: 0, height: size.control.height, borderRadius: size.control.radius, borderWidth: 1, paddingLeft: 12, paddingRight: 10, flexDirection: 'row', alignItems: 'center', gap: 6, overflow: 'hidden' },
  text: { flex: 1, minWidth: 0 },
  caption: { fontSize: 11, lineHeight: 14 },
});
