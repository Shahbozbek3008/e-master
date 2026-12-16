import { Search, X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { icon, MAX_FONT_SCALE, radius, space, textStyle, touchSlop, useColors } from '@/shared/theme';
import { Tap } from '@/shared/ui';

const DEBOUNCE = 300;

export function useDebounced<T>(value: T, delay = DEBOUNCE) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const t = useTranslations();
  const colors = useColors();
  return (
    <View style={[styles.box, { backgroundColor: colors.s3 }]}>
      <Search size={icon.size.md} color={colors.fg3} />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={t('filters.searchPlaceholder')}
        placeholderTextColor={colors.fg3}
        selectionColor={colors.accent}
        cursorColor={colors.accent}
        returnKeyType="search"
        autoCorrect={false}
        maxFontSizeMultiplier={MAX_FONT_SCALE}
        accessibilityLabel={t('filters.search')}
        style={[textStyle('bodyLarge'), styles.input, { color: colors.fg }]}
      />
      {value.length > 0 && (
        <Tap accessibilityRole="button" accessibilityLabel={t('ui.clear')} hitSlop={touchSlop(icon.size.md, icon.size.md)} onPress={() => onChange('')}>
          <X size={icon.size.md} color={colors.fg3} />
        </Tap>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { height: 38, borderRadius: radius.lg, paddingHorizontal: space[2.5], flexDirection: 'row', alignItems: 'center', gap: space[2.5] },
  input: { flex: 1, padding: 0, includeFontPadding: false },
});
