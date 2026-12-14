import '@formatjs/intl-getcanonicallocales/polyfill.js';
import '@formatjs/intl-locale/polyfill.js';
import '@formatjs/intl-pluralrules/polyfill.js';
import '@formatjs/intl-pluralrules/locale-data/en.js';
import '@formatjs/intl-pluralrules/locale-data/ru.js';
import '@formatjs/intl-pluralrules/locale-data/uz.js';
import * as Crypto from 'expo-crypto';

const holder = globalThis as unknown as { crypto?: { randomUUID?: () => string } };

holder.crypto ??= {};
holder.crypto.randomUUID ??= () => Crypto.randomUUID();
