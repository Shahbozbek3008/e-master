import { ApiError } from '@e-master/api';
import { useCallback } from 'react';
import { useTranslations } from 'use-intl';

const KNOWN_CODES = ['UNAUTHENTICATED', 'FORBIDDEN', 'NOT_FOUND', 'INVALID_PHONE', 'INVALID_CODE', 'BLOCKED', 'VALIDATION'] as const;

type KnownCode = (typeof KNOWN_CODES)[number];

const isKnown = (code: string): code is KnownCode => (KNOWN_CODES as readonly string[]).includes(code);

export const isApiError = (error: unknown): error is ApiError => error instanceof ApiError;

export const isUnauthorized = (error: unknown) => isApiError(error) && error.status === 401;

export const isClientError = (error: unknown) => isApiError(error) && error.status >= 400 && error.status < 500;

export function useErrorMessage() {
  const t = useTranslations();
  return useCallback(
    (error: unknown) => {
      if (!isApiError(error)) return t('app.network.offlineToast');
      return isKnown(error.code) ? t(`errors.${error.code}`) : t('errors.generic');
    },
    [t],
  );
}
