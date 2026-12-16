import { Stack } from 'expo-router';
import { X } from 'lucide-react-native';
import { useEffect } from 'react';
import { useTranslations } from 'use-intl';
import { useAuthIntent } from '@/entities/session';
import { useAuthFlow, useCloseAuth } from '@/features/auth';
import { icon, useColors } from '@/shared/theme';
import { IconButton, useStackOptions } from '@/shared/ui';

function CloseButton() {
  const t = useTranslations('ui');
  const colors = useColors();
  const close = useCloseAuth();
  return (
    <IconButton label={t('close')} onPress={close}>
      <X size={icon.size.xl} color={colors.fg} />
    </IconButton>
  );
}

export default function AuthStack() {
  const options = useStackOptions();
  useEffect(
    () => () => {
      useAuthIntent.getState().set(null);
      useAuthFlow.getState().clearGoogle();
    },
    [],
  );
  return (
    <Stack screenOptions={{ ...options, title: '' }}>
      <Stack.Screen name="phone" options={{ headerLeft: () => <CloseButton /> }} />
      <Stack.Screen name="code" />
      <Stack.Screen name="role" options={{ headerBackVisible: false, gestureEnabled: false }} />
      <Stack.Screen name="push" options={{ headerBackVisible: false, gestureEnabled: false }} />
    </Stack>
  );
}
