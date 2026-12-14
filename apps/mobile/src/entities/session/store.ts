import type { SessionUser } from '@e-master/api';
import { create } from 'zustand';
import { api, isUnauthorized, setApiToken } from '@/shared/api';
import { secureToken } from '@/shared/lib/secure-token';
import { storage } from '@/shared/lib/storage';

const USER_KEY = 'session.user';

export type SessionStatus = 'booting' | 'guest' | 'authed';

type SessionState = {
  status: SessionStatus;
  user: SessionUser | null;
  signIn: (token: string, user: SessionUser) => Promise<void>;
  updateUser: (user: SessionUser) => void;
  signOut: () => Promise<void>;
  restore: () => Promise<void>;
};

const readCachedUser = (): SessionUser | null => {
  const raw = storage.getString(USER_KEY);
  return raw ? (JSON.parse(raw) as SessionUser) : null;
};

const cacheUser = (user: SessionUser | null) => {
  if (user) storage.set(USER_KEY, JSON.stringify(user));
  else storage.remove(USER_KEY);
};

export const useSession = create<SessionState>((set) => ({
  status: 'booting',
  user: null,
  signIn: async (token, user) => {
    await secureToken.write(token);
    setApiToken(token);
    cacheUser(user);
    set({ status: 'authed', user });
  },
  updateUser: (user) => {
    cacheUser(user);
    set({ user });
  },
  signOut: async () => {
    await api().auth.logout().catch(() => undefined);
    await secureToken.clear();
    setApiToken(null);
    cacheUser(null);
    set({ status: 'guest', user: null });
  },
  restore: async () => {
    const token = await secureToken.read();
    if (!token) {
      set({ status: 'guest' });
      return;
    }
    setApiToken(token);
    const cached = readCachedUser();
    if (cached) set({ status: 'authed', user: cached });
    try {
      const user = await api().auth.me();
      if (user) {
        cacheUser(user);
        set({ status: 'authed', user });
        return;
      }
    } catch (error) {
      if (cached && !isUnauthorized(error)) return;
    }
    await secureToken.clear();
    setApiToken(null);
    cacheUser(null);
    set({ status: 'guest', user: null });
  },
}));

export const useViewer = () => useSession((state) => state.user);

export const useRole = () => useSession((state) => state.user?.role ?? null);
