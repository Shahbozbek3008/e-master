import { FilePlus2, MapPin, Phone, type LucideIcon } from 'lucide-react-native';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { useRequireAuth } from '@/entities/session';
import { icon, radius, space, useColors } from '@/shared/theme';
import { Button, Text } from '@/shared/ui';

const UNLOCKS: { key: 'phone' | 'post' | 'address'; icon: LucideIcon }[] = [
  { key: 'phone', icon: Phone },
  { key: 'address', icon: MapPin },
  { key: 'post', icon: FilePlus2 },
];

export function GuestAccount() {
  const t = useTranslations('app.guest');
  const colors = useColors();
  const requireAuth = useRequireAuth();
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content} style={{ backgroundColor: colors.bg }}>
      <View style={styles.head}>
        <Text variant="h2" accessibilityRole="header">
          {t('title')}
        </Text>
        <Text variant="bodyLarge" tone="fg2">
          {t('text')}
        </Text>
      </View>
      <View style={styles.list}>
        {UNLOCKS.map(({ key, icon: Icon }) => (
          <View key={key} style={styles.row}>
            <View style={[styles.icon, { backgroundColor: colors.accentSoft }]}>
              <Icon size={icon.size.md} color={colors.accentText} />
            </View>
            <Text variant="bodyLarge">{t(`unlocks.${key}`)}</Text>
          </View>
        ))}
      </View>
      <Button label={t('signIn')} block onPress={() => requireAuth('sign-in')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: space[5], gap: space[7] },
  head: { gap: space[2] },
  list: { gap: space[3.5] },
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  icon: { width: 36, height: 36, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center' },
});
