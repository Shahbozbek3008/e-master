import { TIME_ZONE } from '@e-master/i18n';
import { useMemo, type ReactNode } from 'react';
import { IntlProvider } from 'use-intl';
import { useAppLocale } from './locale';
import { messagesFor } from './messages';

const ignoreMissing = () => undefined;

export function AppIntlProvider({ children }: { children: ReactNode }) {
  const locale = useAppLocale();
  const messages = useMemo(() => messagesFor(locale), [locale]);
  return (
    <IntlProvider locale={locale} messages={messages} timeZone={TIME_ZONE} onError={__DEV__ ? undefined : ignoreMissing}>
      {children}
    </IntlProvider>
  );
}
