import { StyleSheet, View } from 'react-native';
import { radius, space, useColors } from '@/shared/theme';
import { EmptyState, ErrorState, Skeleton } from '@/shared/ui';

type DetailStateProps = { status: 'loading' | 'error' | 'missing'; missingTitle: string; onRetry: () => void };

export function DetailState({ status, missingTitle, onRetry }: DetailStateProps) {
  const colors = useColors();
  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      {status === 'loading' ? (
        <View style={styles.skeleton}>
          <Skeleton height={260} radius={0} />
          <View style={styles.lines}>
            <Skeleton height={26} width="70%" />
            <Skeleton height={16} width="45%" />
            <Skeleton height={96} radius={radius.xxl} />
          </View>
        </View>
      ) : status === 'error' ? (
        <ErrorState onRetry={onRetry} />
      ) : (
        <EmptyState title={missingTitle} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center' },
  skeleton: { flex: 1 },
  lines: { padding: space[4], gap: space[3] },
});
