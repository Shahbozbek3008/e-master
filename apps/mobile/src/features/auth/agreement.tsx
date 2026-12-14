import * as WebBrowser from 'expo-web-browser';
import { useTranslations } from 'use-intl';
import { links } from '@/shared/config/links';
import { Text } from '@/shared/ui';

export function Agreement() {
  const t = useTranslations('app.settings');
  const open = (url: string) => () => void WebBrowser.openBrowserAsync(url);
  return (
    <Text variant="footnote" tone="fg3">
      {t('agreementLead')}{' '}
      <Text variant="footnote" tone="accent" onPress={open(links.terms)} accessibilityRole="link">
        {t('terms')}
      </Text>{' '}
      {t('agreementAnd')}{' '}
      <Text variant="footnote" tone="accent" onPress={open(links.privacy)} accessibilityRole="link">
        {t('privacy')}
      </Text>
      {t('agreementTail')}
    </Text>
  );
}
