import { Check, X } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { icon, radius, space, useColors } from '@/shared/theme';
import { haptics } from '@/shared/lib/haptics';
import { Tap } from './tap';
import { Text } from './text';

type ChipProps = { label: string; selected?: boolean; onPress?: () => void; checkable?: boolean; removeLabel?: string };

export function Chip({ label, selected, onPress, checkable, removeLabel }: ChipProps) {
  const colors = useColors();
  const skin = {
    borderColor: selected ? colors.accent : colors.line2,
    backgroundColor: selected ? colors.accentSoft : colors.s1,
  };
  const color = selected ? colors.accentText : colors.fg;
  const content = (
    <>
      {checkable && selected && <Check size={13} strokeWidth={icon.stroke.strong} color={color} />}
      <Text variant="footnote" weight="medium" style={{ color }}>
        {label}
      </Text>
      {removeLabel && <X size={14} strokeWidth={icon.stroke.strong} color={colors.fg3} />}
    </>
  );
  if (!onPress) return <View style={[styles.chip, styles.static, skin]}>{content}</View>;
  return (
    <Tap
      accessibilityRole={checkable ? 'checkbox' : 'button'}
      accessibilityLabel={removeLabel}
      accessibilityState={checkable ? { checked: !!selected } : { selected: !!selected }}
      feedback="scale"
      onPress={() => {
        haptics.selection();
        onPress();
      }}
      style={[styles.chip, skin]}
    >
      {content}
    </Tap>
  );
}

const styles = StyleSheet.create({
  chip: { height: 34, paddingHorizontal: space[3], borderRadius: radius.pill, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: space[1.5], overflow: 'hidden' },
  static: { height: 30 },
});
