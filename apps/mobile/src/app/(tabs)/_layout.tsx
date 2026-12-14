import { Tabs } from 'expo-router/js-tabs';
import { ClipboardList, Megaphone, Settings, UserRound, Users, Wrench, type LucideIcon } from 'lucide-react-native';
import type { ColorValue } from 'react-native';
import { useTranslations } from 'use-intl';
import { useRole } from '@/entities/session';
import { FONTS, isIOS, useColors } from '@/shared/theme';

const icon = (Icon: LucideIcon) =>
  function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
    return <Icon size={24} color={typeof color === 'string' ? color : undefined} strokeWidth={focused ? 2.2 : 1.8} />;
  };

export default function TabsLayout() {
  const t = useTranslations('app.tabs');
  const colors = useColors();
  const role = useRole();
  const account = role === 'MASTER' ? { title: t('myProfile'), Icon: Wrench } : role === 'USER' ? { title: t('myJobs'), Icon: ClipboardList } : { title: t('guest'), Icon: UserRound };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accentText,
        tabBarInactiveTintColor: colors.fg3,
        tabBarStyle: { backgroundColor: colors.bg, borderTopColor: colors.line },
        tabBarLabelStyle: { fontFamily: FONTS.medium, fontSize: isIOS ? 10 : 12 },
      }}
    >
      <Tabs.Screen name="masters" options={{ title: t('masters'), tabBarIcon: icon(Users) }} />
      <Tabs.Screen name="jobs" options={{ title: t('jobs'), tabBarIcon: icon(Megaphone) }} />
      <Tabs.Screen name="account" options={{ title: account.title, tabBarIcon: icon(account.Icon) }} />
      <Tabs.Screen name="settings" options={{ title: t('settings'), tabBarIcon: icon(Settings) }} />
    </Tabs>
  );
}
