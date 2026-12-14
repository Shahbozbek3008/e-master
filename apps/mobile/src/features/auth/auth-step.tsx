import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space, useColors } from '@/shared/theme';
import { Text } from '@/shared/ui';

type AuthStepProps = { title: string; text?: ReactNode; children?: ReactNode; footer: ReactNode };

export function AuthStep({ title, text, children, footer }: AuthStepProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.root, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" contentInsetAdjustmentBehavior="automatic">
        <View style={styles.head}>
          <Text variant="h1" accessibilityRole="header">
            {title}
          </Text>
          {typeof text === 'string' ? (
            <Text variant="bodyLarge" tone="fg2">
              {text}
            </Text>
          ) : (
            text
          )}
        </View>
        {children}
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, space[4]) }]}>{footer}</View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: space[5], gap: space[6] },
  head: { gap: space[2] },
  footer: { paddingHorizontal: space[5], paddingTop: space[2], gap: space[3] },
});
