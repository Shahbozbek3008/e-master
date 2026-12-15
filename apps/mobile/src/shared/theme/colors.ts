export const media = { scrim: 'rgba(0,0,0,0.6)', veil: 'rgba(0,0,0,0.45)', surface: '#000000', control: 'rgba(255,255,255,0.12)', fg: '#FFFFFF' };

const shared = {
  onAccent: '#1A1206',
  scrim: 'rgba(0,0,0,0.55)',
  telegram: '#2AABEE',
  location: '#3B82F6',
  white: '#FFFFFF',
  black: '#000000',
  media,
  tile: { fg: '#FFFFFF', blue: '#3B82F6', green: '#34A853', gray: '#8E8E93', red: '#E5484D', purple: '#8B5CF6' },
};

export const dark = {
  ...shared,
  bg: '#17212B',
  bg2: '#141D26',
  s1: '#1E2A36',
  s2: '#232E3C',
  s3: '#2B3846',
  line: 'rgba(112,132,153,0.16)',
  line2: 'rgba(112,132,153,0.28)',
  cardBorder: 'rgba(112,132,153,0.16)',
  cardShadow: '0 1px 2px rgba(0,0,0,0.28)',
  raisedShadow: '0 12px 32px rgba(0,0,0,0.45)',
  accentGlow: '0 6px 18px rgba(244,169,59,0.28)',
  fg: '#F5F5F5',
  fg2: '#AEBBC8',
  fg3: '#8799AC',
  accent: '#F4A93B',
  accentPressed: '#F8BA5E',
  accentText: '#F5B04D',
  accentSoft: 'rgba(244,169,59,0.12)',
  ok: '#6DBE94',
  okSoft: 'rgba(109,190,148,0.12)',
  warn: '#EFC35A',
  warnSoft: 'rgba(239,195,90,0.14)',
  bad: '#E88676',
  badSoft: 'rgba(232,134,118,0.12)',
  destructive: '#FF453A',
  nav: 'rgba(23,33,43,0.82)',
  shadow: 'rgba(8,14,20,0.5)',
};

export type Colors = typeof dark;

export const light: Colors = {
  ...shared,
  bg: '#F4F4F1',
  bg2: '#ECECE8',
  s1: '#FFFFFF',
  s2: '#F8F8F6',
  s3: '#EDEDE9',
  line: 'rgba(11,13,18,0.07)',
  line2: 'rgba(11,13,18,0.12)',
  cardBorder: 'rgba(11,13,18,0.05)',
  cardShadow: '0 1px 2px rgba(16,24,32,0.05), 0 4px 16px rgba(16,24,32,0.05)',
  raisedShadow: '0 12px 32px rgba(16,24,32,0.14)',
  accentGlow: '0 6px 18px rgba(242,161,58,0.38)',
  fg: '#0B0D12',
  fg2: '#525866',
  fg3: '#686D76',
  accent: '#F2A13A',
  accentPressed: '#F5B25C',
  accentText: '#A15D07',
  accentSoft: 'rgba(242,161,58,0.14)',
  ok: '#247A50',
  okSoft: 'rgba(36,122,80,0.10)',
  warn: '#7F6300',
  warnSoft: 'rgba(234,179,8,0.16)',
  bad: '#B4402F',
  badSoft: 'rgba(180,64,47,0.09)',
  destructive: '#FF3B30',
  nav: 'rgba(244,244,241,0.9)',
  shadow: 'rgba(11,13,18,0.16)',
};

export type SurfaceLevel = 'card' | 'raised';

export function surface(colors: Colors, level: SurfaceLevel = 'card') {
  return {
    backgroundColor: colors.s1,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    boxShadow: level === 'card' ? colors.cardShadow : colors.raisedShadow,
  };
}

export type Tone ='ok' | 'warn' | 'bad' | 'muted' | 'accent';

export function toneColors(colors: Colors, tone: Tone) {
  switch (tone) {
    case 'ok':
      return { fg: colors.ok, bg: colors.okSoft };
    case 'warn':
      return { fg: colors.warn, bg: colors.warnSoft };
    case 'bad':
      return { fg: colors.bad, bg: colors.badSoft };
    case 'accent':
      return { fg: colors.accentText, bg: colors.accentSoft };
    case 'muted':
      return { fg: colors.fg3, bg: colors.s3 };
  }
}
