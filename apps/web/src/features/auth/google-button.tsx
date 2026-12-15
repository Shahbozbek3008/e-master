'use client';

import { Button } from '@e-master/ui';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import type { GoogleAuthConfig } from './google-config';

type CredentialResponse = { credential: string };

type GoogleIdentity = {
  accounts: {
    id: {
      initialize(options: { client_id: string; callback: (response: CredentialResponse) => void; ux_mode: 'popup' }): void;
      renderButton(parent: HTMLElement, options: { theme: 'outline' | 'filled_black'; size: 'large'; shape: 'rectangular'; text: 'continue_with'; width: number; locale: string }): void;
    };
  };
};

declare global {
  interface Window {
    google?: GoogleIdentity;
  }
}

const SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

function loadGoogleScript() {
  return new Promise<GoogleIdentity>((resolve, reject) => {
    if (window.google) return resolve(window.google);
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    const script = existing ?? Object.assign(document.createElement('script'), { src: SCRIPT_SRC, async: true });
    script.addEventListener('load', () => (window.google ? resolve(window.google) : reject(new Error('gsi'))));
    script.addEventListener('error', () => reject(new Error('gsi')));
    if (!existing) document.head.append(script);
  });
}

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function OfficialGoogleButton({ clientId, onCredential, onError }: { clientId: string; onCredential: (idToken: string) => void; onError: () => void }) {
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onCredential, onError });

  useEffect(() => {
    handlers.current = { onCredential, onError };
  });

  useEffect(() => {
    let active = true;
    loadGoogleScript()
      .then((google) => {
        const parent = ref.current;
        if (!active || !parent) return;
        google.accounts.id.initialize({ client_id: clientId, ux_mode: 'popup', callback: ({ credential }) => handlers.current.onCredential(credential) });
        google.accounts.id.renderButton(parent, {
          theme: document.documentElement.dataset.theme === 'dark' ? 'filled_black' : 'outline',
          size: 'large',
          shape: 'rectangular',
          text: 'continue_with',
          width: parent.clientWidth,
          locale,
        });
      })
      .catch(() => active && handlers.current.onError());
    return () => {
      active = false;
    };
  }, [clientId, locale]);

  return <div ref={ref} className="flex h-11 w-full justify-center" />;
}

type GoogleButtonProps = { config: Exclude<GoogleAuthConfig, null>; pending: boolean; onCredential: (idToken: string | null) => void; onError: () => void };

export function GoogleButton({ config, pending, onCredential, onError }: GoogleButtonProps) {
  const t = useTranslations('auth');
  if ('clientId' in config) return <OfficialGoogleButton clientId={config.clientId} onCredential={onCredential} onError={onError} />;
  return (
    <Button type="button" variant="secondary" size="xl" block loading={pending} onClick={() => onCredential(null)}>
      <GoogleMark />
      {t('google')}
    </Button>
  );
}

export function OrDivider() {
  const t = useTranslations('auth');
  return (
    <div className="my-3 flex items-center gap-3 text-xs text-fg-3" aria-hidden>
      <span className="h-px flex-1 bg-line" />
      {t('or')}
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
