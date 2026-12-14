import type { ReactNode } from 'react';
import Svg, { Circle, Ellipse, Line, Path, Rect } from 'react-native-svg';
import { media, useColors, type Colors } from '@/shared/theme';

export type IllustrationName = 'empty' | 'search' | 'error' | 'offline' | 'notifications' | 'notFound';

const STROKE = 2;

type Draw = (colors: Colors) => ReactNode;

const backdrop = (colors: Colors) => (
  <>
    <Circle cx={80} cy={60} r={52} fill={colors.s3} opacity={0.7} />
    <Ellipse cx={80} cy={108} rx={38} ry={4} fill={colors.line2} />
  </>
);

const DRAWINGS: Record<IllustrationName, Draw> = {
  empty: (colors) => (
    <>
      <Rect x={52} y={26} width={56} height={74} rx={10} fill={colors.s1} stroke={colors.line2} strokeWidth={STROKE} />
      <Rect x={67} y={19} width={26} height={13} rx={5} fill={colors.accent} />
      <Rect x={62} y={46} width={36} height={5} rx={2.5} fill={colors.s3} />
      <Rect x={62} y={58} width={26} height={5} rx={2.5} fill={colors.s3} />
      <Rect x={62} y={70} width={31} height={5} rx={2.5} fill={colors.s3} />
      <Circle cx={106} cy={90} r={12} fill={colors.accent} />
      <Line x1={106} y1={84} x2={106} y2={96} stroke={colors.onAccent} strokeWidth={2.6} strokeLinecap="round" />
      <Line x1={100} y1={90} x2={112} y2={90} stroke={colors.onAccent} strokeWidth={2.6} strokeLinecap="round" />
    </>
  ),
  search: (colors) => (
    <>
      <Rect x={36} y={30} width={66} height={56} rx={10} fill={colors.s1} stroke={colors.line2} strokeWidth={STROKE} />
      <Rect x={46} y={42} width={22} height={22} rx={6} fill={colors.s3} />
      <Rect x={74} y={44} width={20} height={5} rx={2.5} fill={colors.s3} />
      <Rect x={74} y={55} width={14} height={5} rx={2.5} fill={colors.s3} />
      <Rect x={46} y={72} width={44} height={5} rx={2.5} fill={colors.s3} />
      <Line x1={113} y1={83} x2={124} y2={95} stroke={colors.accent} strokeWidth={7} strokeLinecap="round" />
      <Circle cx={102} cy={71} r={17} fill={colors.s1} stroke={colors.accent} strokeWidth={4} />
      <Path d="M96 67.5a6.5 6.5 0 0 1 12.4 2.6c0 4.4-6.4 4.4-6.4 8" fill="none" stroke={colors.fg3} strokeWidth={2.4} strokeLinecap="round" />
      <Circle cx={102} cy={81.5} r={1.6} fill={colors.fg3} />
    </>
  ),
  error: (colors) => (
    <>
      <Path d="M56 86h48a17 17 0 0 0 2.6-33.8A26 26 0 0 0 57 49.5 18.5 18.5 0 0 0 56 86z" fill={colors.s1} stroke={colors.line2} strokeWidth={STROKE} strokeLinejoin="round" />
      <Path d="M76 58l-6 12h9l-5 11" fill="none" stroke={colors.fg3} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={108} cy={84} r={12} fill={colors.bad} />
      <Line x1={108} y1={78} x2={108} y2={85} stroke={media.fg} strokeWidth={2.8} strokeLinecap="round" />
      <Circle cx={108} cy={90} r={1.7} fill={media.fg} />
    </>
  ),
  offline: (colors) => (
    <>
      <Path d="M46 60a48 48 0 0 1 68 0" fill="none" stroke={colors.fg3} strokeWidth={7} strokeLinecap="round" />
      <Path d="M57 72a32 32 0 0 1 46 0" fill="none" stroke={colors.fg3} strokeWidth={7} strokeLinecap="round" />
      <Path d="M68 84a16 16 0 0 1 24 0" fill="none" stroke={colors.fg3} strokeWidth={7} strokeLinecap="round" />
      <Circle cx={80} cy={96} r={5} fill={colors.fg3} />
      <Line x1={50} y1={36} x2={110} y2={100} stroke={colors.s3} strokeWidth={12} strokeLinecap="round" />
      <Line x1={50} y1={36} x2={110} y2={100} stroke={colors.accent} strokeWidth={6} strokeLinecap="round" />
    </>
  ),
  notifications: (colors) => (
    <>
      <Path d="M80 26c-14.4 0-24 11-24 25v17l-8 12h64l-8-12V51c0-14-9.6-25-24-25z" fill={colors.s1} stroke={colors.line2} strokeWidth={STROKE} strokeLinejoin="round" />
      <Path d="M71 86a9 9 0 0 0 18 0" fill={colors.accent} />
      <Path d="M104 30h9l-9 10h9" fill="none" stroke={colors.fg3} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M117 16h6l-6 7h6" fill="none" stroke={colors.fg3} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  notFound: (colors) => (
    <>
      <Path d="M44 40l24-8 24 8 24-8v56l-24 8-24-8-24 8z" fill={colors.s1} stroke={colors.line2} strokeWidth={STROKE} strokeLinejoin="round" />
      <Line x1={68} y1={32} x2={68} y2={88} stroke={colors.line2} strokeWidth={STROKE} />
      <Line x1={92} y1={40} x2={92} y2={96} stroke={colors.line2} strokeWidth={STROKE} />
      <Path d="M54 70c8-14 18 4 28-6s16-4 22-12" fill="none" stroke={colors.accent} strokeWidth={3} strokeLinecap="round" strokeDasharray="1 7" />
      <Line x1={98} y1={46} x2={108} y2={56} stroke={colors.bad} strokeWidth={3.2} strokeLinecap="round" />
      <Line x1={108} y1={46} x2={98} y2={56} stroke={colors.bad} strokeWidth={3.2} strokeLinecap="round" />
    </>
  ),
};

type IllustrationProps = { name: IllustrationName; size?: number };

export function Illustration({ name, size = 160 }: IllustrationProps) {
  const colors = useColors();
  return (
    <Svg width={size} height={(size * 120) / 160} viewBox="0 0 160 120" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {backdrop(colors)}
      {DRAWINGS[name](colors)}
    </Svg>
  );
}
