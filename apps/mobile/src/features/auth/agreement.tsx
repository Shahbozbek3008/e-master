import * as WebBrowser from 'expo-web-browser';
import type { ReactNode } from 'react';
import { useTranslations } from 'use-intl';
import { links } from '@/shared/config/links';
import { Text } from '@/shared/ui';

function LegalLink({ url, children }: { url: string; children: ReactNode }) {
  return (
    <Text variant="footnote" tone="accent" onPress={() => void WebBrowser.openBrowserAsync(url)} accessibilityRole="link">
      {children}
    </Text>
  );
}

export function Agreement() {
  const t = useTranslations('app.settings');
  return (
    <Text variant="footnote" tone="fg3">
      {t.rich('agreement', {
        terms: (chunks) => <LegalLink url={links.terms}>{chunks}</LegalLink>,
        privacy: (chunks) => <LegalLink url={links.privacy}>{chunks}</LegalLink>,
      })}
    </Text>
  );
}
