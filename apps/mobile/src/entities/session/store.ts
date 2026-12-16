import type { SessionUser } from '@e-master/api';
import { create } from 'zustand';
import { api, isUnauthorized, queryClient, setApiToken } from '@/shared/api';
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
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SessionUser;
  } catch {
    storage.remove(USER_KEY);
    return null;
  }
};

const cacheUser = (user: SessionUser | null) => {
  if (user) storage.set(USER_KEY, JSON.stringify(user));
  else storage.remove(USER_KEY);
};

// Almost every query depends on who is asking (own jobs, profile, revealed contacts, isOwner),
// and the cache is persisted to disk. When the viewer changes, nothing cached for the previous
// viewer may be shown: reset drops the data (so it is no longer persisted) and refetches what is on screen.
const resetViewerData = () => void queryClient.resetQueries();

export const useSession = create<SessionState>((set, get) => ({
  status: 'booting',
  user: null,
  signIn: async (token, user) => {
    const previous = get().user;
    await secureToken.write(token);
    setApiToken(token);
    cacheUser(user);
    set({ status: 'authed', user });
    if (previous?.id === user.id) void queryClient.invalidateQueries();
    else resetViewerData();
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
    resetViewerData();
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
        if (cached && cached.id !== user.id) resetViewerData();
        return;
      }
    } catch (error) {
      if (cached && !isUnauthorized(error)) return;
    }
    await secureToken.clear();
    setApiToken(null);
    cacheUser(null);
    set({ status: 'guest', user: null });
    resetViewerData();
  },
}));

export const useViewer = () => useSession((state) => state.user);

export const useRole = () => useSession((state) => state.user?.role ?? null);
