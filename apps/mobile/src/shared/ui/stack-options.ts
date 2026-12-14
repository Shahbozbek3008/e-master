import { useMemo } from 'react';
import { FONTS, isIOS, useColors } from '@/shared/theme';

export function useStackOptions() {
  const colors = useColors();
  return useMemo(
    () => ({
      headerStyle: { backgroundColor: colors.bg },
      headerTintColor: colors.accentText,
      headerTitleStyle: { fontFamily: FONTS.semibold, color: colors.fg, fontSize: 17 },
      headerLargeTitleStyle: { fontFamily: FONTS.bold, color: colors.fg },
      headerShadowVisible: false,
      headerLargeTitleShadowVisible: false,
      headerBackButtonDisplayMode: 'minimal' as const,
      contentStyle: { backgroundColor: colors.bg },
      animation: isIOS ? ('default' as const) : ('slide_from_right' as const),
    }),
    [colors],
  );
}
