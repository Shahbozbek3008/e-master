import type { ReactNode } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path, Polygon, Rect } from 'react-native-svg';
import { useColors, type Colors } from '@/shared/theme';

export type SlideKey = 'masters' | 'post' | 'jobs';

const VIEW_W = 320;
const VIEW_H = 240;
const STROKE = 2;

const starPoints = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 ? r * 0.45 : r;
    return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
  }).join(' ');

function Photo({ x, y, size, colors, tint }: { x: number; y: number; size: number; colors: Colors; tint?: boolean }) {
  const ground = tint ? colors.accent : colors.fg3;
  return (
    <>
      <Rect x={x} y={y} width={size} height={size} rx={8} fill={tint ? colors.accentSoft : colors.s3} />
      <Path
        d={`M${x + 5} ${y + size - 7} L${x + size * 0.38} ${y + size * 0.45} L${x + size * 0.58} ${y + size * 0.68} L${x + size * 0.72} ${y + size * 0.55} L${x + size - 5} ${y + size - 7} Z`}
        fill={ground}
        opacity={tint ? 0.9 : 0.55}
      />
      <Circle cx={x + size * 0.72} cy={y + size * 0.3} r={size * 0.1} fill={tint ? colors.accent : colors.fg3} opacity={tint ? 1 : 0.55} />
    </>
  );
}

function PricePin({ cx, cy, selected, colors }: { cx: number; cy: number; selected?: boolean; colors: Colors }) {
  const fill = selected ? colors.accent : colors.s1;
  return (
    <>
      <Ellipse cx={cx} cy={cy + 2} rx={7} ry={2.5} fill={colors.bg} opacity={0.35} />
      <Circle cx={cx} cy={cy} r={3} fill={selected ? colors.accent : colors.fg3} />
      <Rect x={cx - 25} y={cy - 32} width={50} height={22} rx={11} fill={fill} stroke={selected ? colors.accent : colors.line2} strokeWidth={1.5} />
      <Path d={`M${cx - 5} ${cy - 11.5} L${cx} ${cy - 5} L${cx + 5} ${cy - 11.5} Z`} fill={fill} />
      <Rect x={cx - 14} y={cy - 24} width={28} height={6} rx={3} fill={selected ? colors.onAccent : colors.fg3} opacity={selected ? 0.9 : 0.7} />
    </>
  );
}

const backdrop = (colors: Colors) => (
  <>
    <Circle cx={160} cy={118} r={104} fill={colors.s3} opacity={0.55} />
    <Ellipse cx={160} cy={224} rx={92} ry={5} fill={colors.line2} />
  </>
);

const SCENES: Record<SlideKey, (colors: Colors) => ReactNode> = {
  masters: (colors) => (
    <>
      <G rotation={7} origin="176, 116">
        <Rect x={106} y={40} width={140} height={152} rx={16} fill={colors.s2} stroke={colors.line2} strokeWidth={STROKE} />
        <Rect x={122} y={150} width={36} height={28} rx={7} fill={colors.s3} />
        <Rect x={164} y={150} width={36} height={28} rx={7} fill={colors.s3} />
      </G>
      <Rect x={78} y={48} width={150} height={160} rx={16} fill={colors.s1} stroke={colors.line2} strokeWidth={STROKE} />
      <Circle cx={104} cy={76} r={14} fill={colors.accentSoft} />
      <Circle cx={104} cy={72} r={5} fill={colors.accent} />
      <Path d="M95.5 85.5a8.5 7 0 0 1 17 0" fill={colors.accent} />
      <Rect x={126} y={66} width={66} height={7} rx={3.5} fill={colors.fg2} opacity={0.8} />
      <Rect x={126} y={79} width={44} height={6} rx={3} fill={colors.s3} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Polygon key={i} points={starPoints(97 + i * 14, 104, 5.5)} fill={colors.accent} />
      ))}
      <Rect x={170} y={100} width={22} height={7} rx={3.5} fill={colors.s3} />
      <Photo x={90} y={118} size={40} colors={colors} />
      <Photo x={134} y={118} size={40} colors={colors} tint />
      <Photo x={178} y={118} size={40} colors={colors} />
      <Rect x={90} y={178} width={58} height={7} rx={3.5} fill={colors.s3} />
      <Rect x={166} y={172} width={52} height={18} rx={9} fill={colors.accent} />
      <Rect x={178} y={178} width={28} height={6} rx={3} fill={colors.onAccent} opacity={0.9} />
      <Circle cx={226} cy={52} r={15} fill={colors.ok} stroke={colors.bg} strokeWidth={3} />
      <Path d="M219.5 52.5l4.5 4.5 8.5-9" fill="none" stroke={colors.bg} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  post: (colors) => (
    <>
      <Defs>
        <ClipPath id="post-map">
          <Rect x={110} y={82} width={122} height={70} rx={10} />
        </ClipPath>
      </Defs>
      <Rect x={96} y={38} width={150} height={168} rx={16} fill={colors.s1} stroke={colors.line2} strokeWidth={STROKE} />
      <Rect x={110} y={54} width={84} height={8} rx={4} fill={colors.fg2} opacity={0.8} />
      <Rect x={110} y={68} width={56} height={6} rx={3} fill={colors.s3} />
      <G clipPath="url(#post-map)">
        <Rect x={110} y={82} width={122} height={70} fill={colors.s3} />
        <Path d="M104 132 C140 118 176 146 238 122" fill="none" stroke={colors.s1} strokeWidth={6} />
        <Path d="M156 76 L178 158" fill="none" stroke={colors.s1} strokeWidth={4} />
        <Path d="M104 98 C150 104 190 90 238 96" fill="none" stroke={colors.s1} strokeWidth={3} />
      </G>
      <Ellipse cx={171} cy={127} rx={7} ry={2.5} fill={colors.fg3} opacity={0.35} />
      <Path d="M171 126s-14-13.5-14-24a14 14 0 0 1 28 0c0 10.5-14 24-14 24z" fill={colors.accent} />
      <Circle cx={171} cy={102} r={5} fill={colors.s1} />
      <Rect x={110} y={166} width={122} height={26} rx={9} fill={colors.accent} />
      <Rect x={148} y={176} width={46} height={6} rx={3} fill={colors.onAccent} opacity={0.9} />
      <Circle cx={86} cy={70} r={27} fill={colors.accent} stroke={colors.bg} strokeWidth={4} />
      <Path d="M74 64.5h6l13-8v27l-13-8h-6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z" fill={colors.onAccent} />
      <Path d="M78 76.5l2.5 8" stroke={colors.onAccent} strokeWidth={3} strokeLinecap="round" />
      <Path d="M98 64a8 8 0 0 1 0 12" fill="none" stroke={colors.onAccent} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M258 46l2.2 5.3 5.3 2.2-5.3 2.2-2.2 5.3-2.2-5.3-5.3-2.2 5.3-2.2z" fill={colors.accent} />
      <Circle cx={270} cy={72} r={3} fill={colors.accent} opacity={0.6} />
      <Circle cx={64} cy={160} r={3.5} fill={colors.fg3} opacity={0.4} />
    </>
  ),
  jobs: (colors) => (
    <>
      <Defs>
        <ClipPath id="jobs-map">
          <Rect x={54} y={30} width={212} height={164} rx={18} />
        </ClipPath>
      </Defs>
      <Rect x={54} y={30} width={212} height={164} rx={18} fill={colors.s2} stroke={colors.line2} strokeWidth={STROKE} />
      <G clipPath="url(#jobs-map)">
        <Rect x={70} y={44} width={44} height={30} rx={6} fill={colors.s3} />
        <Rect x={196} y={128} width={52} height={34} rx={6} fill={colors.s3} />
        <Circle cx={232} cy={58} r={20} fill={colors.ok} opacity={0.16} />
        <Path d="M40 178 C100 156 170 204 280 170" fill="none" stroke={colors.tile.blue} strokeWidth={12} opacity={0.22} />
        <Path d="M40 120 C110 98 180 142 280 108" fill="none" stroke={colors.s1} strokeWidth={9} />
        <Path d="M132 20 L156 210" fill="none" stroke={colors.s1} strokeWidth={7} />
        <Path d="M40 66 C120 74 200 52 280 64" fill="none" stroke={colors.s1} strokeWidth={4} />
      </G>
      <Circle cx={84} cy={150} r={11} fill={colors.tile.blue} opacity={0.2} />
      <Circle cx={84} cy={150} r={5.5} fill={colors.tile.blue} stroke={colors.s1} strokeWidth={2} />
      <PricePin cx={100} cy={98} colors={colors} />
      <PricePin cx={176} cy={150} colors={colors} />
      <PricePin cx={212} cy={96} colors={colors} selected />
      <Rect x={84} y={170} width={180} height={50} rx={13} fill={colors.s1} stroke={colors.accent} strokeWidth={1.5} />
      <Photo x={92} y={177} size={36} colors={colors} tint />
      <Rect x={136} y={184} width={86} height={7} rx={3.5} fill={colors.fg2} opacity={0.8} />
      <Rect x={136} y={198} width={48} height={6} rx={3} fill={colors.s3} />
      <Rect x={200} y={198} width={52} height={6} rx={3} fill={colors.accent} />
    </>
  ),
};

export function SlideArt({ name, width }: { name: SlideKey; width: number }) {
  const colors = useColors();
  return (
    <Svg width={width} height={(width * VIEW_H) / VIEW_W} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {backdrop(colors)}
      {SCENES[name](colors)}
    </Svg>
  );
}
