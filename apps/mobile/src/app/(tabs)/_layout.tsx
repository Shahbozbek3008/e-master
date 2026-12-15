import { router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { ClipboardList, Megaphone, Settings, UserRound, Users, Wrench, type LucideIcon } from 'lucide-react-native';
import type { ColorValue } from 'react-native';
import { useTranslations } from 'use-intl';
import { useRequireAuth, useRole } from '@/entities/session';
import { icon } from '@/shared/theme';
import { TabBar } from '@/widgets/tab-bar';

const POST_AT = 2;

const tabIcon = (Icon: LucideIcon) =>
  function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
    return <Icon size={icon.size.xl} color={typeof color === 'string' ? color : undefined} strokeWidth={focused ? icon.stroke.strong : icon.stroke.regular} />;
  };

export default function TabsLayout() {
  const t = useTranslations('app.tabs');
  const role = useRole();
  const requireAuth = useRequireAuth();
  const account = role === 'MASTER' ? { title: t('myProfile'), Icon: Wrench } : role === 'USER' ? { title: t('myJobs'), Icon: ClipboardList } : { title: t('guest'), Icon: UserRound };
  const post = role === 'MASTER' ? undefined : { label: t('post'), at: POST_AT, onPress: () => requireAuth('create-job', () => router.push('/job/new')) };

  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <TabBar {...props} post={post} />}>
      <Tabs.Screen name="masters" options={{ title: t('masters'), tabBarIcon: tabIcon(Users) }} />
      <Tabs.Screen name="jobs" options={{ title: t('jobs'), tabBarIcon: tabIcon(Megaphone) }} />
      <Tabs.Screen name="account" options={{ title: account.title, tabBarIcon: tabIcon(account.Icon) }} />
      <Tabs.Screen name="settings" options={{ title: t('settings'), tabBarIcon: tabIcon(Settings) }} />
    </Tabs>
  );
}
