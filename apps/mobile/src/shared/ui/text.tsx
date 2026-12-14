import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';
import { MAX_FONT_SCALE, textStyle, useColors, type Colors, type FontWeight, type TextVariant } from '@/shared/theme';

export type TextTone = 'fg' | 'fg2' | 'fg3' | 'accent' | 'ok' | 'bad' | 'warn' | 'onAccent' | 'inverse';

const TONE: Record<TextTone, (colors: Colors) => string> = {
  fg: (colors) => colors.fg,
  fg2: (colors) => colors.fg2,
  fg3: (colors) => colors.fg3,
  accent: (colors) => colors.accentText,
  ok: (colors) => colors.ok,
  bad: (colors) => colors.bad,
  warn: (colors) => colors.warn,
  onAccent: (colors) => colors.onAccent,
  inverse: (colors) => colors.bg,
};

export type TextProps = NativeTextProps & {
  variant?: TextVariant;
  weight?: FontWeight;
  tone?: TextTone;
  align?: 'left' | 'center' | 'right';
  tabular?: boolean;
};

export function Text({ variant = 'body', weight, tone = 'fg', align, tabular, style, ...props }: TextProps) {
  const colors = useColors();
  return (
    <NativeText
      maxFontSizeMultiplier={MAX_FONT_SCALE}
      {...props}
      style={[
        textStyle(variant, weight),
        { color: TONE[tone](colors) },
        align && { textAlign: align },
        tabular && { fontVariant: ['tabular-nums'] },
        style,
      ]}
    />
  );
}
