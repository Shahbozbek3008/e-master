import { StyleSheet, View } from 'react-native';
import { Button } from './button';
import { Text } from './text';

type EmptyStateProps = { title: string; text?: string; action?: { label: string; onPress: () => void } };

export function EmptyState({ title, text, action }: EmptyStateProps) {
  return (
    <View style={styles.wrap}>
      <Text variant="h3" align="center">
        {title}
      </Text>
      {text && (
        <Text variant="callout" tone="fg2" align="center">
          {text}
        </Text>
      )}
      {action && <Button label={action.label} onPress={action.onPress} style={styles.action} />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingVertical: 48, paddingHorizontal: 24, alignItems: 'center', gap: 6 },
  action: { marginTop: 10 },
});
