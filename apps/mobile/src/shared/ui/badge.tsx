import { StyleSheet, View } from 'react-native';
import { radius, space, type Tone, toneColors, useColors } from '@/shared/theme';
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
  badge: { alignSelf: 'flex-start', height: 22, paddingHorizontal: space[2], borderRadius: radius.sm, flexDirection: 'row', alignItems: 'center', gap: space[1] },
  dot: { width: 6, height: 6, borderRadius: radius.pill },
});
