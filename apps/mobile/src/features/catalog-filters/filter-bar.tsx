import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { ALL, useCategoryOptions, type CategoryValue } from '@/entities/category';
import { ALL_DISTRICTS, useDistrictName, useDistrictOptions } from '@/entities/district';
import { haptics } from '@/shared/lib/haptics';
import { space } from '@/shared/theme';
import { PickerField, SelectSheet, useSheet } from '@/shared/ui';

type FilterBarProps = {
  category: CategoryValue;
  district: string;
  onChange: (patch: { category?: CategoryValue; district?: string }) => void;
  trailing?: ReactNode;
};

export function FilterBar({ category, district, onChange, trailing }: FilterBarProps) {
  const t = useTranslations();
  const categorySheet = useSheet();
  const districtSheet = useSheet();
  const categories = useCategoryOptions();
  const districts = useDistrictOptions();
  const districtName = useDistrictName();

  const pick = (patch: { category?: CategoryValue; district?: string }) => {
    haptics.selection();
    onChange(patch);
  };

  return (
    <View style={styles.row}>
      <PickerField
        caption={t('filters.category')}
        value={category === ALL ? t('categories.all') : t(`categories.${category}`)}
        active={category !== ALL}
        onPress={() => categorySheet.current?.open()}
      />
      <PickerField caption={t('filters.district')} value={districtName(district)} active={district !== ALL_DISTRICTS} onPress={() => districtSheet.current?.open()} />
      {trailing}
      <SelectSheet<CategoryValue> ref={categorySheet} title={t('filters.category')} options={categories} value={category} searchable onSelect={(value) => pick({ category: value })} />
      <SelectSheet ref={districtSheet} title={t('filters.district')} options={districts} value={district} searchable onSelect={(value) => pick({ district: value })} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space[2], alignItems: 'center' },
});
