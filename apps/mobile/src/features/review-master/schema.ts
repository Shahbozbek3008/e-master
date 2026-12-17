import { REVIEW_TEXT_MAX, REVIEW_TEXT_MIN, type ReviewScore } from '@e-master/api';
import { z } from 'zod';

export const reviewSchema = z.object({
  score: z
    .number()
    .int()
    .min(1)
    .max(5)
    .nullable()
    .refine((value): value is number => value !== null, { error: 'score' })
    .transform((value) => value as ReviewScore),
  text: z.string().trim().min(REVIEW_TEXT_MIN, { error: 'text' }).max(REVIEW_TEXT_MAX),
});

export type ReviewFormInput = z.input<typeof reviewSchema>;
export type ReviewFormValues = z.output<typeof reviewSchema>;
