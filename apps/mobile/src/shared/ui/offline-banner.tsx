import { useNetInfo } from '@react-native-community/netinfo';
import { WifiOff } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslations } from 'use-intl';
import { icon, space, useColors } from '@/shared/theme';
import { Text } from './text';

export function OfflineBanner() {
  const { isConnected } = useNetInfo();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const t = useTranslations('app.network');
  if (isConnected !== false) return null;
  return (
    <Animated.View entering={FadeInUp} exiting={FadeOutUp} accessibilityRole="alert" style={[styles.banner, { paddingTop: insets.top + 6, backgroundColor: colors.warnSoft }]}>
      <View style={styles.row}>
        <WifiOff size={icon.size.sm} color={colors.warn} strokeWidth={icon.stroke.strong} />
        <Text variant="footnote" weight="medium" tone="warn">
          {t('offline')}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100, paddingBottom: space[2], paddingHorizontal: space[4] },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[2] },
});
