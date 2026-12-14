import { MESSAGES, type Locale } from '@e-master/i18n';
import { APP_MESSAGES, type AppMessages } from './app-messages';

export type Messages = (typeof MESSAGES)[Locale] & { app: AppMessages };

export const messagesFor = (locale: Locale) => ({ ...MESSAGES[locale], app: APP_MESSAGES[locale] }) as Messages;
