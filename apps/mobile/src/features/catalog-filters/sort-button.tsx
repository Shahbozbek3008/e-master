import { DEFAULT_JOB_SORT, JOB_SORTS, type JobSort } from '@e-master/api';
import { ArrowDownUp } from 'lucide-react-native';
import { useTranslations } from 'use-intl';
import { haptics } from '@/shared/lib/haptics';
import { icon, size, useColors } from '@/shared/theme';
import { IconButton, SelectSheet, useSheet } from '@/shared/ui';

export function SortButton({ value, onChange }: { value: JobSort; onChange: (sort: JobSort) => void }) {
  const t = useTranslations('filters');
  const colors = useColors();
  const sheet = useSheet();
  const active = value !== DEFAULT_JOB_SORT;
  return (
    <>
      <IconButton
        label={`${t('sort')}: ${t(`sorts.${value}`)}`}
        onPress={() => sheet.current?.open()}
        badge={active}
        badgeColor={colors.accent}
        style={{ width: size.control.height, height: size.control.height, borderRadius: size.control.radius, borderWidth: 1, borderColor: active ? colors.accent : colors.line2, backgroundColor: colors.s1 }}
      >
        <ArrowDownUp size={icon.size.md} color={active ? colors.accentText : colors.fg2} />
      </IconButton>
      <SelectSheet
        ref={sheet}
        title={t('sort')}
        options={JOB_SORTS.map((sort) => ({ value: sort, label: t(`sorts.${sort}`) }))}
        value={value}
        onSelect={(sort) => {
          haptics.selection();
          onChange(sort);
        }}
      />
    </>
  );
}
