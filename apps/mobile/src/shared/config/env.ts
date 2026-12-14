import Constants from 'expo-constants';

type Extra = { domain?: string; apiMode?: string };

const extra = (Constants.expoConfig?.extra ?? {}) as Extra;

export const env = {
  apiMode: extra.apiMode === 'http' ? ('http' as const) : ('mock' as const),
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? `https://${extra.domain ?? 'e-usta.uz'}`,
  webUrl: `https://${extra.domain ?? 'e-usta.uz'}`,
  appVersion: Constants.expoConfig?.version ?? '1.0.0',
};
