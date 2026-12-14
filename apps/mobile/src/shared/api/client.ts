import { createHttpPublicApi, type PublicApi } from '@e-master/api';
import { createMockPublicApi } from '@e-master/api/mock';
import { env } from '@/shared/config/env';

let token: string | null = null;

export const setApiToken = (next: string | null) => {
  token = next;
};

const http = () =>
  createHttpPublicApi({
    baseUrl: env.apiUrl,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

export const api = (): PublicApi => (env.apiMode === 'http' ? http() : createMockPublicApi(token));
