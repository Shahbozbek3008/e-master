import type { Contact } from '@e-master/api';
import { Lock, Phone, Send } from 'lucide-react-native';
import { Linking, StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { icon, useColors } from '@/shared/theme';
import { BottomBar, Button, IconButton, Text } from '@/shared/ui';
import { useCall } from './use-call';

type ContactBarProps = {
  caption: string;
  value: string;
  contact: Contact | null;
  locked: boolean;
  revealLabel: string;
  onReveal: () => void;
  /** Called when the viewer calls or writes; masters use it to unlock reviewing. */
  onContact?: () => void;
};

export function ContactBar({ caption, value, contact, locked, revealLabel, onReveal, onContact }: ContactBarProps) {
  const t = useTranslations();
  const colors = useColors();
  const call = useCall();

  return (
    <BottomBar>
      <View style={styles.summary}>
        <Text variant="caption" tone="fg3" numberOfLines={1}>
          {caption}
        </Text>
        <Text variant="title" weight="semibold" numberOfLines={1} tabular>
          {value}
        </Text>
      </View>
      {locked ? (
        <Button label={revealLabel} icon={<Lock size={icon.size.sm} color={colors.onAccent} />} onPress={onReveal} />
      ) : contact ? (
        <>
          {contact.telegram && (
            <IconButton label={t('common.telegram')} onPress={() => {
                onContact?.();
                void Linking.openURL(`https://t.me/${contact.telegram}`);
              }} style={[styles.telegram, { borderColor: colors.line2 }]}>
              <Send size={icon.size.lg} color={colors.fg} />
            </IconButton>
          )}
          <Button label={t('app.contact.callShort')} icon={<Phone size={icon.size.sm} color={colors.onAccent} />} onPress={() => {
              onContact?.();
              call(contact.phone);
            }}
          />
        </>
      ) : (
        <Text variant="footnote" tone="fg3" style={styles.unavailable}>
          {t('app.contact.unavailable')}
        </Text>
      )}
    </BottomBar>
  );
}

const styles = StyleSheet.create({
  summary: { flex: 1, minWidth: 0 },
  telegram: { borderWidth: 1 },
  unavailable: { maxWidth: 160, textAlign: 'right' },
});
