import { env } from './env';

export const links = {
  master: (id: string) => `${env.webUrl}/uz/masters/${id}`,
  job: (id: string) => `${env.webUrl}/uz/jobs/${id}`,
  terms: `${env.webUrl}/uz/terms`,
  privacy: `${env.webUrl}/uz/privacy`,
  support: 'https://t.me/emaster_uz',
};
