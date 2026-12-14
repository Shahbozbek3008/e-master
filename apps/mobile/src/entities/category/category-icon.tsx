import { CATEGORY_ICONS, type Category } from '@e-master/api';
import { PathIcon } from '@/shared/ui';

export function CategoryIcon({ category, color, size = 20 }: { category: Category; color: string; size?: number }) {
  return <PathIcon d={CATEGORY_ICONS[category]} color={color} size={size} />;
}
