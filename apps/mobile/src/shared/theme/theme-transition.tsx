import { createContext, useCallback, useContext, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Image, StyleSheet, View, useWindowDimensions, type GestureResponderEvent } from 'react-native';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { captureRef } from 'react-native-view-shot';
import { scheduleOnRN } from 'react-native-worklets';

const DURATION = 550;
const SNAPSHOT = { format: 'jpg', quality: 0.92, result: 'tmpfile' } as const;

type Point = { x: number; y: number };
type Frames = { from: string; to: string | null; origin: Point };
type Transition = (apply: () => void) => void;

const ThemeTransitionContext = createContext<Transition>((apply) => apply());

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

export function ThemeTransition({ children }: { children: ReactNode }) {
  const root = useRef<ComponentRef<typeof View>>(null);
  const touch = useRef<Point | null>(null);
  const busy = useRef(false);
  const [frames, setFrames] = useState<Frames | null>(null);
  const { width, height } = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const radius = useSharedValue(0);
  const origin = frames?.origin ?? { x: width / 2, y: height / 2 };
  const maxRadius = Math.hypot(Math.max(origin.x, width - origin.x), Math.max(origin.y, height - origin.y));

  const finish = useCallback(() => {
    setFrames(null);
    busy.current = false;
  }, []);

  const run = useCallback<Transition>(
    (apply) => {
      if (busy.current || reduceMotion) {
        apply();
        return;
      }
      busy.current = true;
      const point = touch.current ?? { x: width / 2, y: height / 2 };
      void (async () => {
        try {
          const from = await captureRef(root, SNAPSHOT);
          setFrames({ from, to: null, origin: point });
          await nextFrame();
          apply();
          await nextFrame();
          const to = await captureRef(root, SNAPSHOT);
          radius.set(0);
          setFrames({ from, to, origin: point });
        } catch {
          apply();
          finish();
        }
      })();
    },
    [finish, height, radius, reduceMotion, width],
  );

  const reveal = () =>
    radius.set(
      withTiming(maxRadius, { duration: DURATION, easing: Easing.bezier(0.4, 0, 0.2, 1), reduceMotion: ReduceMotion.Never }, (done) => {
        if (done) scheduleOnRN(finish);
      }),
    );

  const circle = useAnimatedStyle(() => ({
    left: origin.x - radius.value,
    top: origin.y - radius.value,
    width: radius.value * 2,
    height: radius.value * 2,
    borderRadius: radius.value,
  }));
  const content = useAnimatedStyle(() => ({ left: radius.value - origin.x, top: radius.value - origin.y }));

  return (
    <ThemeTransitionContext.Provider value={run}>
      <View
        ref={root}
        collapsable={false}
        style={styles.fill}
        onTouchStart={(event: GestureResponderEvent) => {
          touch.current = { x: event.nativeEvent.pageX, y: event.nativeEvent.pageY };
        }}
      >
        {children}
      </View>
      {frames && (
        <View style={StyleSheet.absoluteFill} pointerEvents="auto">
          <Image source={{ uri: frames.from }} style={[StyleSheet.absoluteFill, { width, height }]} fadeDuration={0} />
          {frames.to && (
            <Animated.View style={[styles.circle, circle]}>
              <Animated.Image source={{ uri: frames.to }} style={[styles.content, { width, height }, content]} fadeDuration={0} onLoad={reveal} />
            </Animated.View>
          )}
        </View>
      )}
    </ThemeTransitionContext.Provider>
  );
}

export const useThemeTransition = () => useContext(ThemeTransitionContext);

const styles = StyleSheet.create({
  fill: { flex: 1 },
  circle: { position: 'absolute', overflow: 'hidden' },
  content: { position: 'absolute' },
});
