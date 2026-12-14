import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ease, motion, space } from '@/shared/theme';
import { Button, type ButtonVariant } from './button';
import { Illustration, type IllustrationName } from './illustration';
import { Text } from './text';

export type StateAction = { label: string; onPress: () => void; variant?: ButtonVariant };

type EmptyStateProps = { title: string; text?: string; illustration?: IllustrationName; action?: StateAction; secondaryAction?: StateAction };

export function EmptyState({ title, text, illustration = 'empty', action, secondaryAction }: EmptyStateProps) {
  return (
    <Animated.View entering={FadeInDown.duration(motion.slow).easing(ease.decelerate)} style={styles.wrap}>
      <Illustration name={illustration} />
      <View style={styles.copy}>
        <Text variant="h3" align="center" accessibilityRole="header">
          {title}
        </Text>
        {text && (
          <Text variant="callout" tone="fg2" align="center" style={styles.text}>
            {text}
          </Text>
        )}
      </View>
      {(action || secondaryAction) && (
        <View style={styles.actions}>
          {action && <Button label={action.label} variant={action.variant} onPress={action.onPress} />}
          {secondaryAction && <Button label={secondaryAction.label} variant={secondaryAction.variant ?? 'ghost'} onPress={secondaryAction.onPress} />}
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingVertical: space[10], paddingHorizontal: space[6], alignItems: 'center', gap: space[4] },
  copy: { alignItems: 'center', gap: space[1.5] },
  text: { maxWidth: 320 },
  actions: { alignItems: 'center', gap: space[1], marginTop: space[1] },
});
