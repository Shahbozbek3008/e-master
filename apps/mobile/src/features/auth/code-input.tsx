import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { focusRing, makeStyles, radius, space } from '@/shared/theme';
import { Text } from '@/shared/ui';

type CodeInputProps = { length: number; value: string; onChange: (value: string) => void; error?: boolean; label: string; disabled?: boolean };

export function CodeInput({ length, value, onChange, error, label, disabled }: CodeInputProps) {
  const styles = useStyles();
  const [focused, setFocused] = useState(true);
  const cells = Array.from({ length }, (_, index) => value[index] ?? '');

  return (
    <View style={styles.row}>
      {cells.map((digit, index) => {
        const active = focused && !disabled && (index === value.length || (index === length - 1 && value.length === length));
        return (
          <View key={index} style={[styles.cell, active && styles.active, error && styles.error]}>
            <Text variant="h2" tabular>
              {digit}
            </Text>
          </View>
        );
      })}
      <TextInput
        value={value}
        onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, length))}
        maxLength={length}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        autoFocus
        editable={!disabled}
        caretHidden
        accessibilityLabel={label}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={styles.input}
        selectionColor="transparent"
        cursorColor="transparent"
        underlineColorAndroid="transparent"
      />
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  row: { flexDirection: 'row' as const, gap: space[2] },
  cell: { flex: 1, aspectRatio: 0.86, maxWidth: 56, borderRadius: radius.xl, borderWidth: 1, borderColor: colors.line2, backgroundColor: colors.s1, alignItems: 'center' as const, justifyContent: 'center' as const },
  active: { borderColor: colors.accent, boxShadow: focusRing(colors.accentSoft) },
  error: { borderColor: colors.bad },
  // The real input sits over the cells so SMS autofill and paste work; only the cells may show digits.
  // Android draws `color: transparent` input text as black, so the text is also shrunk to 1px and the view faded.
  // Opacity stays above 0.01: below that iOS stops delivering touches to the view.
  input: { position: 'absolute' as const, top: 0, right: 0, bottom: 0, left: 0, color: 'transparent', fontSize: 1, opacity: 0.02 },
}));
