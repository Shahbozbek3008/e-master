import { router } from 'expo-router';
import { MapPinned, Megaphone, Images, type LucideIcon } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslations } from 'use-intl';
import { useRequireAuth } from '@/entities/session';
import { usePrefs } from '@/shared/store/prefs';
import { useColors } from '@/shared/theme';
import { Button, Text } from '@/shared/ui';

const SLIDES: { key: 'masters' | 'post' | 'jobs'; icon: LucideIcon }[] = [
  { key: 'masters', icon: Images },
  { key: 'post', icon: Megaphone },
  { key: 'jobs', icon: MapPinned },
];

export function Onboarding() {
  const t = useTranslations('app.onboarding');
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const list = useRef<FlatList<(typeof SLIDES)[number]>>(null);
  const requireAuth = useRequireAuth();
  const complete = usePrefs((state) => state.completeOnboarding);
  const [index, setIndex] = useState(0);
  const last = index === SLIDES.length - 1;

  const finish = () => {
    complete();
    router.replace('/masters');
  };

  const next = () => {
    if (last) return finish();
    list.current?.scrollToIndex({ index: index + 1 });
    setIndex(index + 1);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.bg, paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 16) }]}>
      <View style={styles.top}>
        {!last && <Button label={t('skip')} variant="ghost" compact onPress={finish} />}
      </View>
      <FlatList
        ref={list}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        getItemLayout={(_, position) => ({ length: width, offset: width * position, index: position })}
        onMomentumScrollEnd={(event) => setIndex(Math.round(event.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.mark, { backgroundColor: colors.accentSoft }]}>
              <item.icon size={44} color={colors.accentText} strokeWidth={1.6} />
            </View>
            <View style={styles.copy}>
              <Text variant="largeTitle" accessibilityRole="header">
                {t(`slides.${item.key}.title`)}
              </Text>
              <Text variant="bodyLarge" tone="fg2">
                {t(`slides.${item.key}.text`)}
              </Text>
            </View>
          </View>
        )}
      />
      <View style={styles.footer}>
        <View style={styles.dots} accessibilityElementsHidden>
          {SLIDES.map((slide, position) => (
            <View key={slide.key} style={[styles.dot, { backgroundColor: position === index ? colors.accent : colors.line2, width: position === index ? 20 : 6 }]} />
          ))}
        </View>
        <Button label={last ? t('start') : t('next')} block onPress={next} />
        <Button
          label={t('haveAccount')}
          variant="ghost"
          block
          onPress={() => {
            finish();
            requireAuth('sign-in');
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  top: { height: 48, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: 8 },
  slide: { flex: 1, paddingHorizontal: 24, justifyContent: 'center', gap: 32 },
  mark: { width: 96, height: 96, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  copy: { gap: 12 },
  footer: { paddingHorizontal: 20, gap: 8 },
  dots: { flexDirection: 'row', gap: 6, justifyContent: 'center', marginBottom: 16 },
  dot: { height: 6, borderRadius: 3 },
});
