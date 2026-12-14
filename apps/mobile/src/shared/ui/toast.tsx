import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { create } from 'zustand';
import { elevation, motion, radius, space, useColors } from '@/shared/theme';
import { Text } from './text';

type ToastState = { message: string | null; id: number; offset: number; show: (message: string) => void; hide: () => void; setOffset: (offset: number) => void };

const useToastStore = create<ToastState>((set) => ({
  message: null,
  id: 0,
  offset: 0,
  show: (message) => set((state) => ({ message, id: state.id + 1 })),
  hide: () => set({ message: null }),
  setOffset: (offset) => set({ offset }),
}));

export const toast = (message: string) => useToastStore.getState().show(message);

export function useToastOffset(offset: number) {
  useEffect(() => {
    useToastStore.getState().setOffset(offset);
    return () => useToastStore.getState().setOffset(0);
  }, [offset]);
}

export function ToastHost() {
  const { message, id, offset, hide } = useToastStore();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(hide, motion.toast);
    return () => clearTimeout(timer);
  }, [message, id, hide]);
  if (!message) return null;
  return (
    <View pointerEvents="none" style={[styles.host, { bottom: insets.bottom + 16 + offset }]}>
      <Animated.View key={id} entering={FadeInDown.duration(motion.base)} exiting={FadeOutDown.duration(motion.fast)} accessibilityLiveRegion="polite" accessibilityRole="alert" style={[styles.toast, { backgroundColor: colors.fg, borderRadius: radius.xxl }]}>
        <Text variant="callout" weight="medium" tone="inverse">
          {message}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  host: { position: 'absolute', left: 16, right: 16, alignItems: 'center', zIndex: 200 },
  toast: { minHeight: 44, paddingHorizontal: space[4], paddingVertical: space[3], justifyContent: 'center', boxShadow: elevation.floating },
});
