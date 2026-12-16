import type { SessionUser } from '@e-master/api';
import { api, queryClient, queryKeys, setApiToken } from '@/shared/api';
import { secureToken } from '@/shared/lib/secure-token';
import { storage } from '@/shared/lib/storage';
import { useSession } from './store';

// Runs against the real mock API: sessions are issued and checked exactly as the app does it.

const MASTER_PHONE = '901234567';
const OWNER_PHONE = '935551234';
const CODE = '123456';

async function signInAs(phone: string) {
  setApiToken(null);
  const result = await api().auth.verifyOtp({ phone, code: CODE });
  if (!result.token || !result.user) throw new Error(`fixture user ${phone} did not sign in`);
  await useSession.getState().signIn(result.token, result.user);
  return result.user;
}

const seedViewerCache = (owner: string) => {
  queryClient.setQueryData(queryKeys.jobs.mine, [{ id: `job-of-${owner}` }]);
  queryClient.setQueryData(queryKeys.profile, { userId: owner });
};

beforeEach(async () => {
  queryClient.clear();
  storage.remove('session.user');
  await secureToken.clear();
  setApiToken(null);
  useSession.setState({ status: 'booting', user: null });
});

afterAll(() => queryClient.clear());

describe('viewer data isolation', () => {
  it('drops the previous viewer’s cached data on sign-out', async () => {
    const user = await signInAs(MASTER_PHONE);
    seedViewerCache(user.id);

    await useSession.getState().signOut();

    expect(useSession.getState()).toMatchObject({ status: 'guest', user: null });
    expect(queryClient.getQueryData(queryKeys.jobs.mine)).toBeUndefined();
    expect(queryClient.getQueryData(queryKeys.profile)).toBeUndefined();
    expect(await secureToken.read()).toBeNull();
  });

  it('never shows one account’s data to the next account on the same device', async () => {
    const first = await signInAs(MASTER_PHONE);
    seedViewerCache(first.id);

    const second = await signInAs(OWNER_PHONE);

    expect(second.id).not.toBe(first.id);
    expect(useSession.getState().user?.id).toBe(second.id);
    expect(queryClient.getQueryData(queryKeys.jobs.mine)).toBeUndefined();
    expect(queryClient.getQueryData(queryKeys.profile)).toBeUndefined();
  });

  it('keeps the cache when the same account signs in again', async () => {
    const user = await signInAs(MASTER_PHONE);
    seedViewerCache(user.id);

    await signInAs(MASTER_PHONE);

    expect(queryClient.getQueryData(queryKeys.profile)).toEqual({ userId: user.id });
  });
});

describe('restore', () => {
  it('starts as guest without a stored token', async () => {
    await useSession.getState().restore();
    expect(useSession.getState().status).toBe('guest');
  });

  it('restores the session from a valid token', async () => {
    const user = await signInAs(OWNER_PHONE);
    useSession.setState({ status: 'booting', user: null });

    await useSession.getState().restore();

    expect(useSession.getState()).toMatchObject({ status: 'authed', user: { id: user.id } });
  });

  it('survives a corrupted cached user instead of crashing on launch', async () => {
    await signInAs(OWNER_PHONE);
    storage.set('session.user', '{not json');
    useSession.setState({ status: 'booting', user: null });

    await expect(useSession.getState().restore()).resolves.toBeUndefined();
    expect(useSession.getState().status).toBe('authed');
  });

  it('signs out and clears viewer data when the stored token is no longer valid', async () => {
    const user = await signInAs(OWNER_PHONE);
    seedViewerCache(user.id);
    await secureToken.write('revoked-token');
    useSession.setState({ status: 'booting', user: null });

    await useSession.getState().restore();

    expect(useSession.getState()).toMatchObject({ status: 'guest', user: null });
    expect(await secureToken.read()).toBeNull();
    expect(queryClient.getQueryData(queryKeys.jobs.mine)).toBeUndefined();
  });

  it('stays signed in offline when a cached user exists', async () => {
    const cached: SessionUser = await signInAs(OWNER_PHONE);
    useSession.setState({ status: 'booting', user: null });
    const offline = jest.fn().mockRejectedValue(new TypeError('Network request failed'));
    const client: typeof import('@/shared/api/client') = jest.requireActual('@/shared/api/client');
    const spy = jest.spyOn(client, 'api').mockReturnValue({ auth: { me: offline } } as unknown as ReturnType<typeof client.api>);

    await useSession.getState().restore();

    expect(offline).toHaveBeenCalled();
    expect(useSession.getState()).toMatchObject({ status: 'authed', user: { id: cached.id } });
    spy.mockRestore();
  });
});
