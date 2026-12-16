import { formatPhone, phoneHref } from '@e-master/api';
import * as Clipboard from 'expo-clipboard';
import { Copy, Phone } from 'lucide-react-native';
import { useCallback } from 'react';
import { Linking } from 'react-native';
import { useTranslations } from 'use-intl';
import { haptics } from '@/shared/lib/haptics';
import { icon, isIOS } from '@/shared/theme';
import { toast, useActionSheet } from '@/shared/ui';

export function useCall() {
  const t = useTranslations('app.contact');
  const showActions = useActionSheet();

  return useCallback(
    (phone: string) => {
      const dial = () => void Linking.openURL(phoneHref(phone)).catch(() => undefined);
      if (!isIOS) {
        dial();
        return;
      }
      showActions({
        title: formatPhone(phone),
        options: [
          { label: t('call'), icon: (color) => <Phone size={icon.size.xl} color={color} />, onPress: dial },
          {
            label: t('copy'),
            icon: (color) => <Copy size={icon.size.xl} color={color} />,
            onPress: () => {
              void Clipboard.setStringAsync(formatPhone(phone));
              haptics.success();
              toast(t('copied'));
            },
          },
        ],
      });
    },
    [showActions, t],
  );
}
