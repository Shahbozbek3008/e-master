import type { JobsQuery, MastersQuery } from '@e-master/api';

export const queryKeys = {
  masters: {
    all: ['masters'] as const,
    list: (query: MastersQuery) => ['masters', 'list', query] as const,
    detail: (id: string) => ['masters', 'detail', id] as const,
    reviews: (id: string) => ['masters', 'reviews', id] as const,
  },
  jobs: {
    all: ['jobs'] as const,
    list: (query: JobsQuery) => ['jobs', 'list', query] as const,
    detail: (id: string) => ['jobs', 'detail', id] as const,
    mine: ['jobs', 'mine'] as const,
  },
  profile: ['profile'] as const,
  session: ['session'] as const,
};
