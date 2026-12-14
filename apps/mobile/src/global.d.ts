import type { Messages } from '@/shared/i18n/messages';
import type { Locale } from '@e-master/i18n';

declare module 'use-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: Messages;
  }
}
