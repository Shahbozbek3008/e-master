import { RefreshControl, type RefreshControlProps } from 'react-native';
import { haptics } from '@/shared/lib/haptics';
import { useColors } from '@/shared/theme';

type RefreshIndicatorProps = Omit<RefreshControlProps, 'onRefresh'> & { onRefresh: () => void };

export function RefreshIndicator({ onRefresh, ...props }: RefreshIndicatorProps) {
  const colors = useColors();
  return (
    <RefreshControl
      tintColor={colors.accent}
      colors={[colors.accent]}
      progressBackgroundColor={colors.s1}
      onRefresh={() => {
        haptics.light();
        onRefresh();
      }}
      {...props}
    />
  );
}
