import '@/shared/lib/polyfills';
import { Onest_400Regular } from '@expo-google-fonts/onest/400Regular';
import { Onest_500Medium } from '@expo-google-fonts/onest/500Medium';
import { Onest_600SemiBold } from '@expo-google-fonts/onest/600SemiBold';
import { Onest_700Bold } from '@expo-google-fonts/onest/700Bold';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import * as Notifications from 'expo-notifications';
import { DarkTheme, DefaultTheme, SplashScreen, Stack, ThemeProvider as NavigationThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useFonts } from 'expo-font';
import { useEffect, useMemo, type ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useTranslations } from 'use-intl';
import { useSession } from '@/entities/session';
import { bindQueryLifecycle, queryClient, queryPersister } from '@/shared/api';
import { AppIntlProvider } from '@/shared/i18n';
import { ThemeProvider, ThemeTransition, useTheme } from '@/shared/theme';
import { ActionSheetProvider, IconProvider, OfflineBanner, ToastHost, useStackOptions } from '@/shared/ui';

void SplashScreen.preventAutoHideAsync();

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

const PERSIST_MAX_AGE = 24 * 60 * 60 * 1000;

function NavigationTheme({ children }: { children: ReactNode }) {
  const { scheme, colors } = useTheme();
  const theme = useMemo(() => {
    const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
    return { ...base, colors: { ...base.colors, primary: colors.accent, background: colors.bg, card: colors.bg, text: colors.fg, border: colors.line } };
  }, [colors, scheme]);
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.bg);
  }, [colors.bg]);
  return <NavigationThemeProvider value={theme}>{children}</NavigationThemeProvider>;
}

function RootStack() {
  const t = useTranslations();
  const { scheme } = useTheme();
  const options = useStackOptions();
  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={options}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false, gestureEnabled: false, animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="auth" options={{ headerShown: false, presentation: 'modal' }} />
        <Stack.Screen name="job/new" options={{ presentation: 'modal', title: t('app.postJob.title') }} />
        <Stack.Screen name="job/[id]/edit" options={{ presentation: 'modal', title: t('app.postJob.editTitle') }} />
        <Stack.Screen name="profile/edit" options={{ presentation: 'modal', title: t('app.editProfile.title') }} />
        <Stack.Screen name="notifications" options={{ presentation: 'modal', title: t('app.notifications.title') }} />
        <Stack.Screen name="gallery" options={{ headerShown: false, presentation: 'fullScreenModal', animation: 'fade' }} />
      </Stack>
      <OfflineBanner />
      <ToastHost />
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Onest_400Regular, Onest_500Medium, Onest_600SemiBold, Onest_700Bold });
  const booting = useSession((state) => state.status === 'booting');
  const ready = fontsLoaded && !booting;

  useEffect(() => {
    void useSession.getState().restore();
    return bindQueryLifecycle();
  }, []);

  useEffect(() => {
    if (ready) void SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeTransition>
        <PersistQueryClientProvider client={queryClient} persistOptions={{ persister: queryPersister, maxAge: PERSIST_MAX_AGE }}>
          <AppIntlProvider>
            <ThemeProvider>
              <IconProvider>
                <NavigationTheme>
                  <BottomSheetModalProvider>
                    <ActionSheetProvider>
                      <RootStack />
                    </ActionSheetProvider>
                  </BottomSheetModalProvider>
                </NavigationTheme>
              </IconProvider>
            </ThemeProvider>
          </AppIntlProvider>
        </PersistQueryClientProvider>
      </ThemeTransition>
    </GestureHandlerRootView>
  );
}
