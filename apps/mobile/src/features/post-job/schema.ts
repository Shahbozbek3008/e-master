import { CATEGORIES, type Category, type GeoPoint } from '@e-master/api';
import { z } from 'zod';

export const TITLE_MIN = 5;
export const TITLE_MAX = 80;
export const DESCRIPTION_MAX = 1000;
export const BUDGET_MAX = 40;
export const ADDRESS_MAX = 120;
export const PHOTOS_MAX = 8;

const point = z.object({ lat: z.number(), lng: z.number() });

export const jobFormSchema = z.object({
  category: z.enum(CATEGORIES as [Category, ...Category[]], { error: 'category' }),
  title: z.string().trim().min(TITLE_MIN, { error: 'title' }).max(TITLE_MAX),
  description: z.string().trim().max(DESCRIPTION_MAX),
  budget: z.string().trim().max(BUDGET_MAX),
  address: z.string().trim().max(ADDRESS_MAX),
  location: point.nullable().refine((value): value is GeoPoint => value !== null, { error: 'pin' }),
});

export type JobFormInput = z.input<typeof jobFormSchema>;
export type JobFormValues = z.output<typeof jobFormSchema>;

export const EMPTY_JOB_FORM: JobFormInput = {
  category: undefined as unknown as Category,
  title: '',
  description: '',
  budget: '',
  address: '',
  location: null,
};
