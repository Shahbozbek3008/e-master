import { avatarColor, initialsOf } from '@e-master/api';
import { StyleSheet, View } from 'react-native';
import { media } from '@/shared/theme';
import { Text } from './text';

type AvatarProps = { name: string; seed?: string; size?: number; radius?: number };

export function Avatar({ name, seed, size = 40, radius }: AvatarProps) {
  return (
    <View accessibilityElementsHidden style={[styles.avatar, { width: size, height: size, borderRadius: radius ?? size / 2, backgroundColor: avatarColor(seed ?? name) }]}>
      <Text weight="semibold" style={{ color: media.fg, fontSize: size * 0.36, lineHeight: size * 0.44 }}>
        {initialsOf(name) || '·'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({ avatar: { alignItems: 'center', justifyContent: 'center' } });
