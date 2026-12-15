import { Platform, type TextStyle } from 'react-native';

export const FONTS = {
  regular: 'Onest_400Regular',
  medium: 'Onest_500Medium',
  semibold: 'Onest_600SemiBold',
  bold: 'Onest_700Bold',
} as const;

export type FontWeight = keyof typeof FONTS;

type Variant = { fontSize: number; lineHeight: number; weight: FontWeight; letterSpacing?: number };

const ios = Platform.OS === 'ios';

export const TEXT_VARIANTS = {
  largeTitle: { fontSize: 34, lineHeight: 40, weight: 'bold', letterSpacing: -1.3 },
  h1: { fontSize: 28, lineHeight: 34, weight: 'bold', letterSpacing: -1 },
  price: { fontSize: 17, lineHeight: 22, weight: 'bold', letterSpacing: -0.3 },
  h2: { fontSize: 22, lineHeight: 28, weight: 'semibold', letterSpacing: -0.6 },
  h3: { fontSize: 19, lineHeight: 24, weight: 'semibold', letterSpacing: -0.3 },
  headline: { fontSize: 17, lineHeight: 22, weight: 'semibold' },
  title: { fontSize: 16, lineHeight: 21, weight: 'semibold' },
  body: { fontSize: 15, lineHeight: 22, weight: 'regular' },
  bodyLarge: { fontSize: 16, lineHeight: 24, weight: 'regular' },
  callout: { fontSize: 14, lineHeight: 20, weight: 'regular' },
  label: { fontSize: 13, lineHeight: 18, weight: 'semibold' },
  footnote: { fontSize: 13, lineHeight: 18, weight: 'regular' },
  caption: { fontSize: 12, lineHeight: 16, weight: 'regular' },
  micro: { fontSize: 11, lineHeight: 14, weight: 'medium' },
  tab: { fontSize: ios ? 10 : 12, lineHeight: ios ? 12 : 16, weight: 'medium' },
} satisfies Record<string, Variant>;

export type TextVariant = keyof typeof TEXT_VARIANTS;

export function textStyle(variant: TextVariant, weight?: FontWeight): TextStyle {
  const spec: Variant = TEXT_VARIANTS[variant];
  return {
    fontFamily: FONTS[weight ?? spec.weight],
    fontSize: spec.fontSize,
    lineHeight: spec.lineHeight,
    letterSpacing: spec.letterSpacing,
  };
}

export const MAX_FONT_SCALE = 1.4;
