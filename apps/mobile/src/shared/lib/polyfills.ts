import * as Crypto from 'expo-crypto';

const holder = globalThis as unknown as { crypto?: { randomUUID?: () => string } };

holder.crypto ??= {};
holder.crypto.randomUUID ??= () => Crypto.randomUUID();
