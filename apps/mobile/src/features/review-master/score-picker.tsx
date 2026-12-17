import { REVIEW_SCORES, type ReviewScore } from '@e-master/api';
import { Star } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { haptics } from '@/shared/lib/haptics';
import { icon, size, space, useColors } from '@/shared/theme';
import { Tap, Text } from '@/shared/ui';

type ScorePickerProps = { value: number | null; onChange: (score: ReviewScore) => void; error?: string };

/** Five large stars as a radio group; the chosen score is named in words underneath. */
export function ScorePicker({ value, onChange, error }: ScorePickerProps) {
  const t = useTranslations('app.reviews');
  const colors = useColors();
  return (
    <View style={styles.wrap}>
      <View accessibilityRole="radiogroup" accessibilityLabel={t('scoreLabel')} style={styles.row}>
        {REVIEW_SCORES.map((score) => {
          const on = value !== null && score <= value;
          return (
            <Tap
              key={score}
              accessibilityRole="radio"
              accessibilityLabel={`${t('starLabel', { score })}, ${t(`scores.${score}`)}`}
              accessibilityState={{ checked: value === score }}
              feedback="scale"
              onPress={() => {
                haptics.selection();
                onChange(score);
              }}
              style={styles.star}
            >
              <Star size={icon.size.xxl} color={on ? colors.accent : colors.line2} fill={on ? colors.accent : 'transparent'} strokeWidth={icon.stroke.regular} />
            </Tap>
          );
        })}
      </View>
      <Text variant="callout" weight="medium" tone={error ? 'bad' : value ? 'accent' : 'fg3'} align="center" accessibilityLiveRegion="polite">
        {error ?? (value ? t(`scores.${value as ReviewScore}`) : t('scoreLabel'))}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: space[1.5] },
  row: { flexDirection: 'row', justifyContent: 'center' },
  star: { width: size.touch + space[1], height: size.touch + space[1], alignItems: 'center', justifyContent: 'center' },
});
