import { z } from 'zod';

export const NAME_MAX = 60;

export const renameSchema = z.object({
  name: z.string().trim().min(2, { error: 'name' }).max(NAME_MAX),
});

export type RenameValues = z.infer<typeof renameSchema>;
