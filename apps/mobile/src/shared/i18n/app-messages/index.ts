import type { Locale } from '@e-master/i18n';
import { en } from './en';
import { ru } from './ru';
import type { AppDictionary } from './types';
import { uz } from './uz';

export const APP_MESSAGES: Record<Locale, AppDictionary> = { uz, ru, en };

export type AppMessages = typeof uz;
