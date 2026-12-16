import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { Check, Search } from 'lucide-react-native';
import { useMemo, useState, type ReactNode, type RefObject } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { haptics } from '@/shared/lib/haptics';
import { icon, radius, space, textStyle, useColors } from '@/shared/theme';
import { Sheet, type SheetHandle } from './sheet';
import { Tap } from './tap';
import { Text } from './text';

export type SelectOption<T extends string> = { value: T; label: string; group?: string; icon?: (color: string) => ReactNode };

type SelectSheetProps<T extends string> = {
  ref: RefObject<SheetHandle | null>;
  title: string;
  options: SelectOption<T>[];
  value: T;
  onSelect: (value: T) => void;
  searchable?: boolean;
  onClose?: () => void;
};

export function SelectSheet<T extends string>({ ref, title, options, value, onSelect, searchable, onClose }: SelectSheetProps<T>) {
  const colors = useColors();
  const t = useTranslations('ui');
  const [query, setQuery] = useState('');
  const visible = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return term ? options.filter((option) => option.label.toLocaleLowerCase().includes(term)) : options;
  }, [options, query]);
  const pick = (next: T) => {
    haptics.selection();
    onSelect(next);
    ref.current?.close();
  };
  const search = searchable && (
    <View style={[styles.search, { backgroundColor: colors.s2, borderColor: colors.line2 }]}>
      <Search size={icon.size.md} color={colors.fg3} />
      <BottomSheetTextInput
        value={query}
        onChangeText={setQuery}
        placeholder={t('search')}
        placeholderTextColor={colors.fg3}
        selectionColor={colors.accent}
        accessibilityLabel={t('search')}
        style={[textStyle('bodyLarge'), styles.searchInput, { color: colors.fg }]}
      />
    </View>
  );
  return (
    <Sheet
      ref={ref}
      title={title}
      header={search}
      onClose={() => {
        setQuery('');
        onClose?.();
      }}
    >
      <View accessibilityRole="radiogroup" style={styles.list}>
        {visible.length === 0 && (
          <Text variant="callout" tone="fg3" align="center" style={styles.empty}>
            {t('noResults')}
          </Text>
        )}
        {visible.map((option, index) => {
          const selected = option.value === value;
          const heading = option.group && option.group !== visible[index - 1]?.group && !query;
          const tint = selected ? colors.accentText : colors.fg;
          return (
            <View key={option.value}>
              {heading && (
                <Text variant="caption" weight="semibold" tone="fg3" style={styles.group}>
                  {option.group}
                </Text>
              )}
              <Tap
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                onPress={() => pick(option.value)}
                style={[styles.row, selected && { backgroundColor: colors.accentSoft }]}
              >
                {option.icon?.(selected ? colors.accentText : colors.fg2)}
                <Text variant="bodyLarge" weight={selected ? 'semibold' : 'regular'} style={[styles.label, { color: tint }]} numberOfLines={1}>
                  {option.label}
                </Text>
                {selected && <Check size={icon.size.md} color={colors.accentText} strokeWidth={icon.stroke.strong} />}
              </Tap>
            </View>
          );
        })}
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  search: { marginHorizontal: space[4], marginBottom: space[2], height: 44, borderRadius: radius.xl, borderWidth: 1, paddingHorizontal: space[3], flexDirection: 'row', alignItems: 'center', gap: space[2] },
  searchInput: { flex: 1, padding: 0 },
  list: { paddingHorizontal: space[2] },
  empty: { paddingVertical: space[6] },
  group: { paddingHorizontal: space[3], paddingTop: space[3.5], paddingBottom: space[1] },
  row: { minHeight: 52, paddingHorizontal: space[3], borderRadius: radius.xl, flexDirection: 'row', alignItems: 'center', gap: space[3.5], overflow: 'hidden' },
  label: { flex: 1 },
});
