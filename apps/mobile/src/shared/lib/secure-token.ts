import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'session.token';

export const secureToken = {
  read: () => SecureStore.getItemAsync(TOKEN_KEY),
  write: (token: string) => SecureStore.setItemAsync(TOKEN_KEY, token),
  clear: () => SecureStore.deleteItemAsync(TOKEN_KEY),
};
