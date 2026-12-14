import type { Media } from '@e-master/api';
import { storage } from '@/shared/lib/storage';
import type { JobFormInput } from './schema';

const KEY = 'post-job.draft';

export type JobDraft = { values: JobFormInput; media: Media[] };

export const jobDraft = {
  read: (): JobDraft | null => {
    const raw = storage.getString(KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as JobDraft;
    } catch {
      return null;
    }
  },
  write: (draft: JobDraft) => storage.set(KEY, JSON.stringify(draft)),
  clear: () => storage.remove(KEY),
};
