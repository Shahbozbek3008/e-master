import { TIME_ZONE } from '@e-master/i18n';
import type { ReactNode } from 'react';
import { IntlProvider } from 'use-intl';
import { LOCALE, messages } from './messages';

const ignoreMissing = () => undefined;

export function AppIntlProvider({ children }: { children: ReactNode }) {
  return (
    <IntlProvider locale={LOCALE} messages={messages} timeZone={TIME_ZONE} onError={__DEV__ ? undefined : ignoreMissing}>
      {children}
    </IntlProvider>
  );
}
