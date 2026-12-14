import { Tabs } from 'expo-router/js-tabs';
import { ClipboardList, Megaphone, Settings, UserRound, Users, Wrench, type LucideIcon } from 'lucide-react-native';
import type { ColorValue } from 'react-native';
import { useTranslations } from 'use-intl';
import { useRole } from '@/entities/session';
import { FONTS, icon, isIOS, useColors } from '@/shared/theme';

const tabIcon = (Icon: LucideIcon) =>
  function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
    return <Icon size={icon.size.tab} color={typeof color === 'string' ? color : undefined} strokeWidth={focused ? icon.stroke.strong : icon.stroke.regular} />;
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
      <Tabs.Screen name="masters" options={{ title: t('masters'), tabBarIcon: tabIcon(Users) }} />
      <Tabs.Screen name="jobs" options={{ title: t('jobs'), tabBarIcon: tabIcon(Megaphone) }} />
      <Tabs.Screen name="account" options={{ title: account.title, tabBarIcon: tabIcon(account.Icon) }} />
      <Tabs.Screen name="settings" options={{ title: t('settings'), tabBarIcon: tabIcon(Settings) }} />
    </Tabs>
  );
}
