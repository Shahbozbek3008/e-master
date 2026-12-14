import { Star } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useColors } from '@/shared/theme';

const STARS = 5;

export function RatingStars({ value, size = 12 }: { value: number; size?: number }) {
  const colors = useColors();
  const filled = Math.round(value);
  return (
    <View style={styles.row} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {Array.from({ length: STARS }, (_, index) => {
        const on = index < filled;
        return <Star key={index} size={size} color={on ? colors.accent : colors.line2} fill={on ? colors.accent : 'transparent'} strokeWidth={1.6} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 1 } });
