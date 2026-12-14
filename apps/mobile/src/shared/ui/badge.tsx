import { StyleSheet, View } from 'react-native';
import { toneColors, useColors, type Tone } from '@/shared/theme';
import { Text } from './text';

type BadgeProps = { label: string; tone?: Tone; dot?: boolean };

export function Badge({ label, tone = 'muted', dot }: BadgeProps) {
  const colors = useColors();
  const skin = toneColors(colors, tone);
  return (
    <View style={[styles.badge, { backgroundColor: skin.bg }]}>
      {dot && <View style={[styles.dot, { backgroundColor: skin.fg }]} />}
      <Text variant="caption" weight="semibold" style={{ color: skin.fg }}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', height: 22, paddingHorizontal: 8, borderRadius: 6, flexDirection: 'row', alignItems: 'center', gap: 5 },
  dot: { width: 6, height: 6, borderRadius: 3 },
});
