import type { ExpoConfig } from 'expo/config';

type Variant = 'development' | 'preview' | 'production';

const variant = (process.env.APP_VARIANT ?? 'development') as Variant;
const domain = process.env.APP_DOMAIN ?? 'e-usta.uz';

const VARIANTS: Record<Variant, { name: string; id: string }> = {
  development: { name: 'e-usta Dev', id: 'uz.eusta.app.dev' },
  preview: { name: 'e-usta Beta', id: 'uz.eusta.app.preview' },
  production: { name: 'e-usta', id: 'uz.eusta.app' },
};

const { name, id } = VARIANTS[variant];

const config: ExpoConfig = {
  name,
  slug: 'e-usta',
  scheme: 'eusta',
  version: '1.0.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: id,
    supportsTablet: false,
    associatedDomains: [`applinks:${domain}`],
    infoPlist: {
      NSLocationWhenInUseUsageDescription: 'Obyekt joyini tez belgilash va yaqin e’lonlarni ko‘rsatish uchun.',
      NSCameraUsageDescription: 'E’lon va ishlaringiz rasmlarini olish uchun.',
      NSPhotoLibraryUsageDescription: 'Rasm va videolarni e’lon yoki profilga qo‘shish uchun.',
      LSApplicationQueriesSchemes: ['tg', 'tel', 'comgooglemaps', 'yandexnavi'],
    },
  },
  android: {
    package: id,
    permissions: ['ACCESS_FINE_LOCATION', 'CAMERA', 'POST_NOTIFICATIONS'],
    blockedPermissions: ['ACCESS_BACKGROUND_LOCATION', 'RECORD_AUDIO'],
    config: { googleMaps: { apiKey: process.env.GOOGLE_MAPS_KEY } },
    intentFilters: [
      {
        action: 'VIEW',
        autoVerify: true,
        data: [
          { scheme: 'https', host: domain, pathPrefix: '/uz/masters' },
          { scheme: 'https', host: domain, pathPrefix: '/uz/jobs' },
        ],
        category: ['BROWSABLE', 'DEFAULT'],
      },
    ],
  },
  locales: { uz: './locales/uz.json', ru: './locales/ru.json', en: './locales/en.json' },
  plugins: [
    './plugins/with-short-cxx-path',
    'expo-router',
    'expo-dev-client',
    'expo-secure-store',
    'expo-localization',
    'expo-web-browser',
    'expo-image',
    'expo-video',
    ['expo-splash-screen', { backgroundColor: '#FAFAF8', dark: { backgroundColor: '#17212B' }, imageWidth: 120 }],
    ['expo-location', { locationWhenInUsePermission: 'Obyekt joyini tez belgilash va yaqin e’lonlarni ko‘rsatish uchun.' }],
    ['expo-image-picker', { photosPermission: 'Rasm va videolarni e’lon yoki profilga qo‘shish uchun.', cameraPermission: 'E’lon va ishlaringiz rasmlarini olish uchun.' }],
    ['expo-notifications', { color: '#F4A93B' }],
  ],
  experiments: { typedRoutes: true },
  extra: { domain, apiMode: process.env.EXPO_PUBLIC_API_MODE ?? 'mock', androidMaps: Boolean(process.env.GOOGLE_MAPS_KEY) },
};

export default config;
