import {
  CATEGORIES,
  MASTER_SKILLS_MAX,
  PAYMENT_METHODS,
  PRICE_UNITS,
  SPOKEN_LANGUAGES,
  WEEKDAYS,
  WORK_TERMS,
  type Category,
  type MasterProfileInput,
  type MyMasterProfile,
  type PriceUnit,
} from '@e-master/api';
import { z } from 'zod';

export const NAME_MAX = 60;
export const ABOUT_MAX = 1000;
export const WORKS_MAX = 12;

const digits = (max: number) => z.string().trim().regex(/^\d*$/, { error: 'number' }).refine((value) => value === '' || Number(value) <= max, { error: 'number' });
const time = z.string().trim().regex(/^(([01]\d|2[0-3]):[0-5]\d)?$/, { error: 'time' });
const enumOf = <T extends string>(values: readonly T[]) => z.enum(values as unknown as [T, ...T[]]);

export const profileSchema = z
  .object({
    name: z.string().trim().min(2, { error: 'name' }).max(NAME_MAX),
    category: enumOf<Category>(CATEGORIES),
    experience: digits(60).refine((value) => value !== '', { error: 'number' }),
    about: z.string().trim().max(ABOUT_MAX),
    priceFrom: z.string().trim().regex(/^\d+$/, { error: 'price' }).refine((value) => Number(value) > 0, { error: 'price' }),
    priceUnit: enumOf<PriceUnit>(PRICE_UNITS),
    telegram: z.string().trim().regex(/^@?[A-Za-z0-9_]{0,32}$/, { error: 'telegram' }),
    districts: z.array(z.string()).min(1, { error: 'districts' }),
    skills: z.array(z.string()).max(MASTER_SKILLS_MAX),
    workDays: z.array(enumOf(WEEKDAYS)),
    workFrom: time,
    workTo: time,
    visitFee: digits(10_000_000),
    warrantyMonths: digits(120),
    teamSize: digits(100),
    payments: z.array(enumOf(PAYMENT_METHODS)),
    terms: z.array(enumOf(WORK_TERMS)),
    languages: z.array(enumOf(SPOKEN_LANGUAGES)),
  })
  .refine((value) => (value.workFrom === '') === (value.workTo === ''), { path: ['workFrom'], error: 'hours' });

export type ProfileForm = z.input<typeof profileSchema>;
export type ProfileValues = z.output<typeof profileSchema>;

const text = (value: number | null) => (value === null ? '' : String(value));
const num = (value: string) => (value === '' ? null : Number(value));

export const toProfileForm = (profile: MyMasterProfile | null, fallbackName: string): ProfileForm => ({
  name: profile?.name ?? fallbackName,
  category: profile?.category ?? (undefined as unknown as Category),
  experience: text(profile?.experience ?? null),
  about: profile?.about ?? '',
  priceFrom: text(profile?.priceFrom ?? null),
  priceUnit: profile?.priceUnit ?? 'SQUARE_METER',
  telegram: profile?.telegram ?? '',
  districts: profile?.districts ?? [],
  skills: profile?.skills ?? [],
  workDays: profile?.workDays ?? [],
  workFrom: profile?.workHours?.from ?? '',
  workTo: profile?.workHours?.to ?? '',
  visitFee: text(profile?.visitFee ?? null),
  warrantyMonths: text(profile?.warrantyMonths ?? null),
  teamSize: text(profile?.teamSize ?? null),
  payments: profile?.payments ?? [],
  terms: profile?.terms ?? [],
  languages: profile?.languages ?? [],
});

export const toProfileInput = (values: ProfileValues, mediaIds: string[]): MasterProfileInput => ({
  name: values.name,
  category: values.category,
  experience: Number(values.experience),
  about: values.about,
  priceFrom: Number(values.priceFrom),
  priceUnit: values.priceUnit,
  telegram: values.telegram.replace(/^@/, '') || null,
  districts: values.districts,
  skills: values.skills,
  workDays: values.workDays,
  workHours: values.workFrom && values.workTo ? { from: values.workFrom, to: values.workTo } : null,
  visitFee: num(values.visitFee),
  warrantyMonths: num(values.warrantyMonths),
  teamSize: num(values.teamSize),
  payments: values.payments,
  terms: values.terms,
  languages: values.languages,
  mediaIds,
});
