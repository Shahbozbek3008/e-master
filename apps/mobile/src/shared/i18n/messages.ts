import { MESSAGES, type Locale } from '@e-master/i18n';
import { appMessages } from './app-messages';

export const LOCALE: Locale = 'uz';

export const messages = { ...MESSAGES[LOCALE], app: appMessages };

export type Messages = typeof messages;
