import { ChevronDown } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { icon, size, space, useColors } from '@/shared/theme';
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
        <Text variant="micro" weight="regular" tone="fg3" numberOfLines={1}>
          {caption}
        </Text>
        <Text variant="callout" weight="semibold" tone={active ? 'accent' : 'fg'} numberOfLines={1}>
          {value}
        </Text>
      </View>
      <ChevronDown size={icon.size.sm} color={colors.fg3} />
    </Tap>
  );
}

const styles = StyleSheet.create({
  field: { flex: 1, minWidth: 0, height: size.control.height, borderRadius: size.control.radius, borderWidth: 1, paddingLeft: space[3], paddingRight: space[2.5], flexDirection: 'row', alignItems: 'center', gap: space[1.5], overflow: 'hidden' },
  text: { flex: 1, minWidth: 0 },
});
