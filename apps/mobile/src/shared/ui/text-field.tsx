import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { focusRing, MAX_FONT_SCALE, size, space, textStyle, useColors } from '@/shared/theme';
import { Text } from './text';

export type TextFieldProps = TextInputProps & {
  label?: string;
  optionalLabel?: string;
  hint?: string;
  error?: string;
  prefix?: ReactNode;
  ref?: ComponentProps<typeof TextInput>['ref'];
  inSheet?: boolean;
};

export function TextField({ ref, inSheet, label, optionalLabel, hint, error, prefix, multiline, style, onFocus, onBlur, ...props }: TextFieldProps) {
  const colors = useColors();
  const [focused, setFocused] = useState(false);
  const Input = (inSheet ? BottomSheetTextInput : TextInput) as typeof TextInput;
  const disabled = props.editable === false;
  const border = error ? colors.bad : focused ? colors.accent : colors.line2;
  return (
    <View style={styles.wrap}>
      {label && (
        <Text variant="label" tone="fg2">
          {label}
          {optionalLabel && <Text variant="label" weight="regular" tone="fg3">{` · ${optionalLabel}`}</Text>}
        </Text>
      )}
      <View
        style={[
          styles.box,
          { borderColor: border, backgroundColor: disabled ? colors.s2 : colors.s1 },
          multiline ? styles.multiline : { height: size.input.height },
          focused && !error && { boxShadow: focusRing(colors.accentSoft) },
        ]}
      >
        {prefix}
        <Input
          ref={ref}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          placeholderTextColor={colors.fg3}
          selectionColor={colors.accent}
          cursorColor={colors.accent}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          aria-invalid={!!error}
          accessibilityLabel={label}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[textStyle('bodyLarge'), styles.input, { color: disabled ? colors.fg3 : colors.fg }, style]}
          {...props}
        />
      </View>
      {(error || hint) && (
        <Text variant="caption" tone={error ? 'bad' : 'fg3'} accessibilityLiveRegion={error ? 'polite' : undefined}>
          {error ?? hint}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space[1.5] },
  box: { borderWidth: 1, borderRadius: size.input.radius, paddingHorizontal: space[3.5], flexDirection: 'row', alignItems: 'center', gap: space[2.5] },
  multiline: { minHeight: 96, paddingVertical: space[3], alignItems: 'flex-start' },
  input: { flex: 1, minWidth: 0, padding: 0, includeFontPadding: false },
});
