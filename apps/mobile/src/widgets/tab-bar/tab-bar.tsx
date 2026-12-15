import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { SquarePlus } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { GestureDetector, usePanGesture, useSimultaneousGestures, useTapGesture } from 'react-native-gesture-handler';
import Animated, { interpolateColor, ReduceMotion, useAnimatedStyle, useSharedValue, withSpring, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { haptics } from '@/shared/lib/haptics';
import { icon, MAX_FONT_SCALE, space, surface, textStyle, useTheme } from '@/shared/theme';

const BAR_HEIGHT = 62;
const BAR_RADIUS = 24;
const INSET = 5;
const LIFT = -1.5;
const GROW = 1.06;
const MAGNIFY = 0.24;
const MAGNIFY_LIFT = -5;
const REACH = 1.3;
const LENS = 0.06;
const CANCEL_Y = -56;
const DRAG_START = 6;
const PRESS = 0.45;
const LEAD = { damping: 26, stiffness: 460, mass: 0.8, reduceMotion: ReduceMotion.System };
const TRAIL = { damping: 24, stiffness: 190, mass: 0.9, reduceMotion: ReduceMotion.System };
const FOLLOW = { damping: 30, stiffness: 520, mass: 0.6, reduceMotion: ReduceMotion.System };
const SETTLE = { damping: 18, stiffness: 300, reduceMotion: ReduceMotion.System };
const LABEL = textStyle('micro', 'semibold');

type PostAction = { label: string; at: number; onPress: () => void };

type TabBarProps = BottomTabBarProps & { post?: PostAction };

type Touch = { x: SharedValue<number>; scrub: SharedValue<number> };

type SlotProps = {
  index: number;
  width: number;
  touch: Touch;
  label: string;
  focused?: boolean;
  accent?: boolean;
  role: 'tab' | 'button';
  renderIcon: (color: string) => ReactNode;
  onSelect: () => void;
};

const slotAt = (x: number, width: number, count: number) => {
  'worklet';
  return Math.min(count - 1, Math.max(0, Math.floor((x - INSET) / width)));
};

function Slot({ index, width, touch, label, focused = false, accent = false, role, renderIcon, onSelect }: SlotProps) {
  const { colors } = useTheme();
  const active = useSharedValue(focused ? 1 : 0);
  const idle = colors.fg3;
  const lit = colors.accentText;
  const center = INSET + index * width + width / 2;

  useEffect(() => {
    active.set(withSpring(focused ? 1 : 0, SETTLE));
  }, [focused, active]);

  const { x, scrub } = touch;
  const reach = width * REACH;

  const near = (fingerX: number, amount: number) => {
    'worklet';
    if (reach === 0) return 0;
    return amount * Math.max(0, 1 - Math.abs(fingerX - center) / reach);
  };

  const lift = useAnimatedStyle(() => {
    const hover = near(x.get(), scrub.get());
    return {
      transform: [
        { translateY: LIFT * active.get() + MAGNIFY_LIFT * hover },
        { scale: 1 + (GROW - 1) * active.get() + MAGNIFY * hover },
      ],
    };
  });
  const glow = useAnimatedStyle(() => ({ opacity: Math.max(active.get(), near(x.get(), scrub.get())) }));
  const tint = useAnimatedStyle(() => ({ color: interpolateColor(Math.max(active.get(), near(x.get(), scrub.get())), [0, 1], [idle, lit]) }));

  return (
    <View
      accessible
      accessibilityRole={role}
      accessibilityState={role === 'tab' ? { selected: focused } : undefined}
      accessibilityLabel={label}
      accessibilityActions={[{ name: 'activate' }]}
      onAccessibilityAction={onSelect}
      style={styles.slot}
    >
      <Animated.View style={lift}>
        {renderIcon(accent ? lit : idle)}
        {!accent && <Animated.View style={[styles.overlay, glow]}>{renderIcon(lit)}</Animated.View>}
      </Animated.View>
      <Animated.Text maxFontSizeMultiplier={MAX_FONT_SCALE} numberOfLines={1} style={[LABEL, tint]}>
        {label}
      </Animated.Text>
    </View>
  );
}

export function TabBar({ state, descriptors, emitter, navigateToTab, insets, post }: TabBarProps) {
  const { colors } = useTheme();
  const [width, setWidth] = useState(0);
  const count = state.routes.length + (post ? 1 : 0);
  const slotWidth = width > 0 ? (width - INSET * 2) / count : 0;
  const activeSlot = post && state.index >= post.at ? state.index + 1 : state.index;
  const postSlot = post ? post.at : -1;

  const x = useSharedValue(0);
  const scrub = useSharedValue(0);
  const hovered = useSharedValue(-1);
  const left = useSharedValue(-1);
  const right = useSharedValue(-1);
  const touch: Touch = { x, scrub };

  useEffect(() => {
    if (slotWidth === 0) return;
    const nextLeft = INSET + activeSlot * slotWidth;
    const nextRight = nextLeft + slotWidth;
    if (left.get() < 0) {
      left.set(nextLeft);
      right.set(nextRight);
      return;
    }
    const forward = nextLeft > left.get();
    left.set(withSpring(nextLeft, forward ? TRAIL : LEAD));
    right.set(withSpring(nextRight, forward ? LEAD : TRAIL));
  }, [activeSlot, slotWidth, left, right]);

  const routeAt = (slot: number) => (post && slot > post.at ? slot - 1 : slot);

  const select = (slot: number) => {
    if (slot === postSlot && post) {
      haptics.light();
      post.onPress();
      return;
    }
    const route = state.routes[routeAt(slot)];
    if (!route) return;
    const focused = route.key === state.routes[state.index]?.key;
    const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
    if (focused || event.defaultPrevented) return;
    haptics.selection();
    navigateToTab(route.key);
  };

  const tick = () => haptics.selection();

  const settle = (slot: number) => {
    'worklet';
    const target = slot === postSlot || slot < 0 ? activeSlot : slot;
    const nextLeft = INSET + target * slotWidth;
    left.set(withSpring(nextLeft, LEAD));
    right.set(withSpring(nextLeft + slotWidth, LEAD));
  };

  const follow = (fingerX: number) => {
    'worklet';
    const nextLeft = Math.min(INSET + (count - 1) * slotWidth, Math.max(INSET, fingerX - slotWidth / 2));
    left.set(withSpring(nextLeft, FOLLOW));
    right.set(withSpring(nextLeft + slotWidth, FOLLOW));
  };

  const tap = useTapGesture({
    onDeactivate: (event) => {
      'worklet';
      if (event.canceled || slotWidth === 0) return;
      scheduleOnRN(select, slotAt(event.x, slotWidth, count));
    },
  });

  const pan = usePanGesture({
    minDistance: DRAG_START,
    onBegin: (event) => {
      'worklet';
      x.set(event.x);
      scrub.set(withSpring(PRESS, SETTLE));
    },
    onFinalize: () => {
      'worklet';
      scrub.set(withSpring(0, SETTLE));
    },
    onActivate: (event) => {
      'worklet';
      if (slotWidth === 0) return;
      x.set(event.x);
      hovered.set(slotAt(event.x, slotWidth, count));
      scrub.set(withSpring(1, SETTLE));
      follow(event.x);
    },
    onUpdate: (event) => {
      'worklet';
      if (slotWidth === 0) return;
      x.set(event.x);
      const lifted = event.y < CANCEL_Y;
      scrub.set(withSpring(lifted ? 0 : 1, SETTLE));
      if (lifted) {
        if (hovered.get() !== -1) settle(-1);
        hovered.set(-1);
        return;
      }
      const slot = slotAt(event.x, slotWidth, count);
      if (slot !== hovered.get()) {
        hovered.set(slot);
        scheduleOnRN(tick);
      }
      follow(event.x);
    },
    onDeactivate: (event) => {
      'worklet';
      scrub.set(withSpring(0, SETTLE));
      const slot = event.canceled || event.y < CANCEL_Y ? -1 : hovered.get();
      hovered.set(-1);
      settle(slot);
      if (slot >= 0) scheduleOnRN(select, slot);
    },
  });

  const gesture = useSimultaneousGestures(tap, pan);

  const lens = useAnimatedStyle(() => ({
    left: left.get(),
    width: Math.max(right.get() - left.get(), 0),
    transform: [{ scaleY: 1 + LENS * scrub.get() }],
  }));

  const measure = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);

  const slots: ReactNode[] = state.routes.map((route, index) => {
    const { options } = descriptors[route.key]!;
    const focused = index === state.index;
    const slot = post && index >= post.at ? index + 1 : index;
    return (
      <Slot
        key={route.key}
        index={slot}
        width={slotWidth}
        touch={touch}
        role="tab"
        focused={focused}
        label={options.title ?? route.name}
        renderIcon={(color) => options.tabBarIcon?.({ focused, color, size: icon.size.xl })}
        onSelect={() => select(slot)}
      />
    );
  });

  if (post) {
    slots.splice(
      post.at,
      0,
      <Slot
        key="post"
        index={post.at}
        width={slotWidth}
        touch={touch}
        role="button"
        accent
        label={post.label}
        renderIcon={(color) => <SquarePlus size={icon.size.xl} color={color} strokeWidth={icon.stroke.regular} />}
        onSelect={() => select(post.at)}
      />,
    );
  }

  return (
    <View style={[styles.wrap, { backgroundColor: colors.bg, paddingBottom: Math.max(insets.bottom, space[2]) + space[1] }]}>
      <GestureDetector gesture={gesture}>
        <View onLayout={measure} style={[styles.bar, surface(colors, 'raised')]}>
          {slotWidth > 0 && <Animated.View pointerEvents="none" style={[styles.indicator, { backgroundColor: colors.accentSoft }, lens]} />}
          {slots}
        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: space[4], paddingTop: space[1.5] },
  bar: { height: BAR_HEIGHT, borderRadius: BAR_RADIUS, flexDirection: 'row', alignItems: 'center', paddingHorizontal: INSET },
  indicator: { position: 'absolute', top: INSET, bottom: INSET, borderRadius: BAR_RADIUS - INSET },
  overlay: { position: 'absolute', top: 0, left: 0 },
  slot: { flex: 1, minWidth: 0, height: '100%', alignItems: 'center', justifyContent: 'center', gap: 3 },
});
