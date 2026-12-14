import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView, type BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { useCallback, useImperativeHandle, useRef, type ReactNode, type Ref } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { size, space, useColors } from '@/shared/theme';
import { Text } from './text';

const MAX_HEIGHT = 0.78;

export type SheetHandle = { open: () => void; close: () => void };

type SheetProps = { ref?: Ref<SheetHandle>; title?: string; subtitle?: string; children: ReactNode; header?: ReactNode; onClose?: () => void; scrollable?: boolean };

export function Sheet({ ref, title, subtitle, children, header, onClose, scrollable = true }: SheetProps) {
  const modal = useRef<BottomSheetModal>(null);
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  useImperativeHandle(ref, () => ({ open: () => modal.current?.present(), close: () => modal.current?.dismiss() }), []);
  const backdrop = useCallback(
    (props: BottomSheetBackdropProps) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} opacity={0.45} pressBehavior="close" />,
    [],
  );
  const body = (
    <>
      {(title || subtitle) && (
        <View style={styles.head}>
          {title && (
            <Text variant="h3" accessibilityRole="header">
              {title}
            </Text>
          )}
          {subtitle && (
            <Text variant="footnote" tone="fg3">
              {subtitle}
            </Text>
          )}
        </View>
      )}
      {header}
      {children}
    </>
  );
  return (
    <BottomSheetModal
      ref={modal}
      enableDynamicSizing
      maxDynamicContentSize={height * MAX_HEIGHT}
      backdropComponent={backdrop}
      onDismiss={onClose}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: colors.s1, borderRadius: size.sheet.radius }}
      handleIndicatorStyle={{ backgroundColor: colors.line2, width: 36, height: 5 }}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
    >
      {scrollable ? (
        <BottomSheetScrollView contentContainerStyle={{ paddingBottom: insets.bottom + space[3] }} keyboardShouldPersistTaps="handled">
          {body}
        </BottomSheetScrollView>
      ) : (
        <View style={{ paddingBottom: insets.bottom + space[3] }}>{body}</View>
      )}
    </BottomSheetModal>
  );
}

export const useSheet = () => useRef<SheetHandle>(null);

const styles = StyleSheet.create({
  head: { paddingHorizontal: space[5], paddingTop: space[1], paddingBottom: space[2.5], gap: space[0.5] },
});
