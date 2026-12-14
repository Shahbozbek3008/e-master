import type { uz } from './uz';

type Widen<T> = { readonly [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

export type AppDictionary = Widen<typeof uz>;
