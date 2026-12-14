import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { makeStyles, size, space } from '@/shared/theme';
import { Tap } from './tap';

type CardProps = { children: ReactNode; onPress?: () => void; style?: StyleProp<ViewStyle>; padded?: boolean; accessibilityLabel?: string };

export function Card({ children, onPress, style, padded, accessibilityLabel }: CardProps) {
  const styles = useStyles();
  const body = [styles.card, padded && styles.padded, style];
  if (!onPress) return <View style={body}>{children}</View>;
  return (
    <Tap accessibilityRole="button" accessibilityLabel={accessibilityLabel} feedback="scale" onPress={onPress} style={body}>
      {children}
    </Tap>
  );
}

const useStyles = makeStyles((colors) => ({
  card: { backgroundColor: colors.s1, borderColor: colors.line, borderWidth: 1, borderRadius: size.card.radius, overflow: 'hidden' as const },
  padded: { padding: space[3.5] },
}));
