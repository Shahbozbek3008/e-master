import { LucideProvider } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { icon, useColors } from '@/shared/theme';

export function IconProvider({ children }: { children: ReactNode }) {
  const colors = useColors();
  return (
    <LucideProvider color={colors.fg} size={icon.size.xl} strokeWidth={icon.stroke.regular} absoluteStrokeWidth>
      {children}
    </LucideProvider>
  );
}
