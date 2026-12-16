import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, type RenderOptions } from '@testing-library/react-native';
import type { ReactElement, ReactNode } from 'react';
import { IntlProvider } from 'use-intl';
import { messagesFor } from '@/shared/i18n/messages';

export const TEST_LOCALE = 'uz' as const;
export const messages = messagesFor(TEST_LOCALE);

/** Renders with the providers every screen relies on: real Uzbek messages and an isolated query client. */
export async function renderWithApp(ui: ReactElement, options?: RenderOptions) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <IntlProvider locale={TEST_LOCALE} messages={messages} timeZone="Asia/Tashkent">
        {children}
      </IntlProvider>
    </QueryClientProvider>
  );
  const view = await render(ui, { wrapper: Wrapper, ...options });
  return { client, ...view };
}
