import Svg, { Path } from 'react-native-svg';
import { icon } from '@/shared/theme';

type PathIconProps = { d: string; size?: number; color: string; strokeWidth?: number };

export function PathIcon({ d, size = icon.size.lg, color, strokeWidth = icon.stroke.regular }: PathIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={(strokeWidth * 24) / size} strokeLinecap="round" strokeLinejoin="round">
      <Path d={d} />
    </Svg>
  );
}
