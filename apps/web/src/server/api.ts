import { createHttpPublicApi, type PublicApi } from '@e-master/api';
import { createMockPublicApi } from '@e-master/api/mock';
import { cache } from 'react';
import type { GoogleAuthConfig } from '@/features/auth/google-config';
import { readToken } from './session';

const httpMode = process.env.API_MODE === 'http';

export const isMockApi = !httpMode;

export function googleAuthConfig(): GoogleAuthConfig {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  if (clientId) return { clientId };
  return isMockApi ? { demo: true } : null;
}

export function createApi(token: string | null): PublicApi {
  if (!httpMode) return createMockPublicApi(token);
  return createHttpPublicApi({
    baseUrl: process.env.API_BASE_URL ?? 'http://localhost:8000',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
}

export const getApi = cache(async () => createApi(await readToken()));

export const getViewer = cache(async () => {
  const api = await getApi();
  return api.auth.me().catch(() => null);
});
