import { ALL_CATEGORIES_ICON, CATEGORIES, CATEGORY_GROUP_OF, CATEGORY_ICONS, type Category } from '@e-master/api';
import { useMemo } from 'react';
import { useTranslations } from 'use-intl';
import { PathIcon, type SelectOption } from '@/shared/ui';

export const ALL = 'all' as const;

export type CategoryValue = Category | typeof ALL;

export function useCategoryOptions({ withAll = true }: { withAll?: boolean } = {}) {
  const t = useTranslations();
  return useMemo(() => {
    const items: SelectOption<CategoryValue>[] = CATEGORIES.map((category) => ({
      value: category,
      label: t(`categories.${category}`),
      group: t(`categoryGroups.${CATEGORY_GROUP_OF[category]}`),
      icon: (color: string) => <PathIcon d={CATEGORY_ICONS[category]} color={color} />,
    }));
    if (!withAll) return items;
    const all: SelectOption<CategoryValue> = { value: ALL, label: t('categories.all'), icon: (color: string) => <PathIcon d={ALL_CATEGORIES_ICON} color={color} /> };
    return [all, ...items];
  }, [t, withAll]);
}
