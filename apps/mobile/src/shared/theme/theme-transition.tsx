import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Image,
  StyleSheet,
  View,
  useWindowDimensions,
  type GestureResponderEvent,
  type HostInstance,
} from "react-native";
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { captureRef } from "react-native-view-shot";
import { scheduleOnRN } from "react-native-worklets";

const DURATION = 420;
const EASING = Easing.bezier(0.42, 0, 0.58, 1);
const SNAPSHOT = { format: "jpg", quality: 1, result: "tmpfile" } as const;

export type Point = { x: number; y: number };
export type RevealMode = "expand" | "collapse";

type Frame = { uri: string; origin: Point };
type Run = (
  apply: () => void,
  options: { mode: RevealMode; origin?: Point },
) => void;
type ThemeTransitionValue = { run: Run; lastTouch: () => Point | null };

const ThemeTransitionContext = createContext<ThemeTransitionValue>({
  run: (apply) => apply(),
  lastTouch: () => null,
});

const nextFrame = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  );

export function ThemeTransition({ children }: { children: ReactNode }) {
  const root = useRef<HostInstance>(null);
  const touch = useRef<Point | null>(null);
  const busy = useRef(false);
  const loaded = useRef<(() => void) | null>(null);
  const [base, setBase] = useState<Frame | null>(null);
  const [top, setTop] = useState<Frame | null>(null);
  const { width, height } = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const radius = useSharedValue(0);
  const origin = (top ?? base)?.origin ?? { x: width / 2, y: height / 2 };

  const finish = useCallback(() => {
    setTop(null);
    setBase(null);
    busy.current = false;
  }, []);

  const run = useCallback<Run>(
    (apply, options) => {
      if (busy.current || reduceMotion) {
        apply();
        return;
      }
      busy.current = true;
      const point = options.origin ??
        touch.current ?? { x: width / 2, y: height / 2 };
      const far = Math.hypot(
        Math.max(point.x, width - point.x),
        Math.max(point.y, height - point.y),
      );
      const show = (uri: string, set: (frame: Frame) => void) =>
        new Promise<void>((resolve) => {
          loaded.current = resolve;
          set({ uri, origin: point });
        });
      const animate = (to: number) =>
        radius.set(
          withTiming(
            to,
            {
              duration: DURATION,
              easing: EASING,
              reduceMotion: ReduceMotion.Never,
            },
            (done) => {
              if (done) scheduleOnRN(finish);
            },
          ),
        );
      void (async () => {
        try {
          const previous = await captureRef(root, SNAPSHOT);
          if (options.mode === "collapse") {
            radius.set(far);
            await show(previous, setTop);
            apply();
            await nextFrame();
            animate(0);
            return;
          }
          await show(previous, setBase);
          apply();
          await nextFrame();
          const next = await captureRef(root, SNAPSHOT);
          radius.set(0);
          await show(next, setTop);
          animate(far);
        } catch {
          apply();
          finish();
        }
      })();
    },
    [finish, height, radius, reduceMotion, width],
  );

  const value = useMemo<ThemeTransitionValue>(
    () => ({ run, lastTouch: () => touch.current }),
    [run],
  );

  const circle = useAnimatedStyle(() => ({
    left: origin.x - radius.value,
    top: origin.y - radius.value,
    width: radius.value * 2,
    height: radius.value * 2,
    borderRadius: radius.value,
  }));
  const content = useAnimatedStyle(() => ({
    left: radius.value - origin.x,
    top: radius.value - origin.y,
  }));

  const onLoad = () => {
    loaded.current?.();
    loaded.current = null;
  };

  return (
    <ThemeTransitionContext.Provider value={value}>
      <View
        ref={root}
        collapsable={false}
        style={styles.fill}
        onTouchStart={(event: GestureResponderEvent) => {
          touch.current = {
            x: event.nativeEvent.pageX,
            y: event.nativeEvent.pageY,
          };
        }}
      >
        {children}
      </View>
      {(base || top) && (
        <View style={StyleSheet.absoluteFill} pointerEvents="auto">
          {base && (
            <Image
              source={{ uri: base.uri }}
              style={{ width, height }}
              fadeDuration={0}
              onLoad={onLoad}
            />
          )}
          {top && (
            <Animated.View style={[styles.circle, circle]}>
              <Animated.Image
                source={{ uri: top.uri }}
                style={[styles.content, { width, height }, content]}
                fadeDuration={0}
                onLoad={onLoad}
              />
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
  circle: { position: "absolute", overflow: "hidden" },
  content: { position: "absolute" },
});
