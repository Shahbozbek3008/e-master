import { Image, type ImageProps } from 'expo-image';
import { useColors } from '@/shared/theme';

export function MediaImage({ style, ...props }: ImageProps) {
  const colors = useColors();
  return <Image cachePolicy="memory-disk" contentFit="cover" transition={150} recyclingKey={typeof props.source === 'object' && props.source && 'uri' in props.source ? props.source.uri : undefined} {...props} style={[{ backgroundColor: colors.s3 }, style]} />;
}
