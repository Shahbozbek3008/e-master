import Svg, { Path } from 'react-native-svg';

type PathIconProps = { d: string; size?: number; color: string; strokeWidth?: number };

export function PathIcon({ d, size = 20, color, strokeWidth = 1.7 }: PathIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <Path d={d} />
    </Svg>
  );
}
