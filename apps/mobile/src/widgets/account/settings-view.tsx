import { formatPhone } from '@e-master/api';
import { LOCALE_LABELS, LOCALES, type Locale } from '@e-master/i18n';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Bell, CircleCheck, FileText, Globe, LogOut, MapPin, MapPinned, Moon, Send, Shield, Trash2, UserRound } from 'lucide-react-native';
import { useRef } from 'react';
import { Linking, ScrollView, StyleSheet } from 'react-native';
import { useTranslations } from 'use-intl';
import { useRequireAuth, useSession } from '@/entities/session';
import { usePushPermission } from '@/features/notifications';
import { RegionSheet, useRegionText } from '@/features/region-picker';
import { useThemeSwitch } from '@/features/theme-switch';
import { env } from '@/shared/config/env';
import { links } from '@/shared/config/links';
import { confirm } from '@/shared/lib/confirm';
import { usePrefs, type ThemePreference } from '@/shared/store/prefs';
import { type Point, space, useColors, useThemeTransition } from '@/shared/theme';
import { ListGroup, ListRow, SelectSheet, Text, toast, useSheet } from '@/shared/ui';

const THEMES: ThemePreference[] = ['system', 'light', 'dark'];

export function SettingsView() {
  const t = useTranslations();
  const colors = useColors();
  const user = useSession((state) => state.user);
  const signOut = useSession((state) => state.signOut);
  const requireAuth = useRequireAuth();
  const theme = usePrefs((state) => state.theme);
  const locale = usePrefs((state) => state.locale);
  const setLocale = usePrefs((state) => state.setLocale);
  const notifyNearby = usePrefs((state) => state.notifyNearby);
  const notifyStatus = usePrefs((state) => state.notifyStatus);
  const setNotify = usePrefs((state) => state.setNotify);
  const push = usePushPermission();
  const themeSheet = useSheet();
  const languageSheet = useSheet();
  const regionSheet = useSheet();
  const regionText = useRegionText();
  const switchTheme = useThemeSwitch();
  const { lastTouch } = useThemeTransition();
  const themeOrigin = useRef<Point | null>(null);
  const pendingTheme = useRef<ThemePreference | null>(null);
  const pendingLanguage = useRef<Locale | null>(null);
  const master = user?.role === 'MASTER';
  const pushOn = push.status === 'granted';

  const openThemeSheet = () => {
    themeOrigin.current = lastTouch();
    themeSheet.current?.open();
  };

  const applyPendingTheme = () => {
    const next = pendingTheme.current;
    pendingTheme.current = null;
    if (next) switchTheme(next, themeOrigin.current ?? undefined);
  };

  const applyPendingLanguage = () => {
    const next = pendingLanguage.current;
    pendingLanguage.current = null;
    if (next && next !== locale) setLocale(next);
  };

  const togglePush = () => (pushOn ? void Linking.openSettings() : void push.request());

  const logout = async () => {
    const ok = await confirm({ title: t('app.settings.logoutTitle'), message: t('app.settings.logoutText'), confirmLabel: t('app.settings.logout'), cancelLabel: t('common.cancel'), destructive: true });
    if (!ok) return;
    await signOut();
    toast(t('auth.signedOut'));
  };

  const deleteAccount = async () => {
    const ok = await confirm({ title: t('app.settings.deleteTitle'), message: t('app.settings.deleteText'), confirmLabel: t('app.settings.deleteConfirm'), cancelLabel: t('common.cancel'), destructive: true });
    if (ok) await Linking.openURL(links.support);
  };

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content} style={{ backgroundColor: colors.bg }}>
      <ListGroup title={t('app.settings.account')}>
        {user ? (
          <ListRow
            icon={UserRound}
            tint="accent"
            title={user.name || formatPhone(user.phone)}
            subtitle={[user.name ? formatPhone(user.phone) : null, master ? t('app.settings.roleMaster') : t('app.settings.roleUser')].filter(Boolean).join(' · ')}
            onPress={() => (master ? router.navigate('/account') : router.push('/profile/edit'))}
          />
        ) : (
          <ListRow icon={UserRound} tint="accent" title={t('app.settings.signIn')} subtitle={t('app.settings.signInHint')} onPress={() => requireAuth('sign-in')} />
        )}
      </ListGroup>

      <ListGroup title={t('app.settings.appearance')}>
        <ListRow icon={Moon} tint="purple" title={t('app.settings.theme')} value={t(`app.settings.themes.${theme}`)} onPress={openThemeSheet} />
      </ListGroup>

      <ListGroup title={t('app.settings.languageRegion')} footer={t('app.settings.regionHint')}>
        <ListRow icon={Globe} tint="blue" title={t('app.settings.language')} value={LOCALE_LABELS[locale]} onPress={() => languageSheet.current?.open()} />
        <ListRow icon={MapPinned} tint="green" title={t('app.settings.region')} value={regionText} onPress={() => regionSheet.current?.open()} />
      </ListGroup>

      {user && (
        <ListGroup title={t('app.settings.notifications')}>
          <ListRow
            icon={Bell}
            tint="red"
            title={t('app.settings.push')}
            subtitle={pushOn ? t('app.settings.pushOn') : t('app.settings.pushOff')}
            toggle={{ value: pushOn, onChange: togglePush }}
          />
          {master && (
            <ListRow icon={MapPin} tint="green" title={t('app.settings.notifyNearby')} toggle={{ value: notifyNearby, onChange: (value) => setNotify({ notifyNearby: value }) }} />
          )}
          <ListRow
            icon={CircleCheck}
            tint="green"
            title={master ? t('app.settings.notifyProfileStatus') : t('app.settings.notifyJobStatus')}
            subtitle={t('app.settings.notifyStatusHint')}
            toggle={{ value: notifyStatus, onChange: (value) => setNotify({ notifyStatus: value }) }}
          />
        </ListGroup>
      )}

      <ListGroup title={t('app.settings.help')}>
        <ListRow icon={Send} tint="blue" title={t('app.settings.support')} onPress={() => void Linking.openURL(links.support)} />
        <ListRow icon={FileText} tint="gray" title={t('app.settings.terms')} onPress={() => void WebBrowser.openBrowserAsync(links.terms)} />
        <ListRow icon={Shield} tint="gray" title={t('app.settings.privacy')} onPress={() => void WebBrowser.openBrowserAsync(links.privacy)} />
      </ListGroup>

      {user && (
        <ListGroup>
          <ListRow icon={LogOut} destructive title={t('app.settings.logout')} onPress={() => void logout()} />
          <ListRow icon={Trash2} destructive title={t('app.settings.delete')} onPress={() => void deleteAccount()} />
        </ListGroup>
      )}

      <Text variant="caption" tone="fg3" align="center" tabular>
        {t('app.settings.version', { version: env.appVersion })}
      </Text>

      <SelectSheet
        ref={themeSheet}
        title={t('app.settings.theme')}
        options={THEMES.map((value) => ({ value, label: t(`app.settings.themes.${value}`) }))}
        value={theme}
        onSelect={(next) => {
          pendingTheme.current = next;
        }}
        onClose={applyPendingTheme}
      />

      <RegionSheet ref={regionSheet} />

      <SelectSheet
        ref={languageSheet}
        title={t('app.settings.language')}
        options={LOCALES.map((value) => ({ value, label: LOCALE_LABELS[value] }))}
        value={locale}
        onSelect={(next) => {
          pendingLanguage.current = next;
        }}
        onClose={applyPendingLanguage}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: space[2], paddingBottom: space[10] },
});
