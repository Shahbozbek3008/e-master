import { useQueryClient } from '@tanstack/react-query';
import { Phone } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { useTranslations } from 'use-intl';
import { masterQuery } from '@/entities/master';
import { useRequireAuth, useSession } from '@/entities/session';
import { useErrorMessage } from '@/shared/api';
import { icon, touchSlop, useColors } from '@/shared/theme';
import { Tap, toast } from '@/shared/ui';
import { useCall } from './use-call';
import { useMarkContacted } from './use-mark-contacted';

const SIZE = 40;

export function CallMasterButton({ masterId, name }: { masterId: string; name: string }) {
  const t = useTranslations();
  const colors = useColors();
  const queryClient = useQueryClient();
  const requireAuth = useRequireAuth();
  const errorMessage = useErrorMessage();
  const call = useCall();
  const markContacted = useMarkContacted();
  const [busy, setBusy] = useState(false);

  const reveal = async () => {
    setBusy(true);
    try {
      const viewer = useSession.getState().user?.id ?? null;
      const master = await queryClient.fetchQuery(masterQuery(masterId, viewer));
      if (master?.contact) {
        markContacted(masterId);
        call(master.contact.phone);
      }
      else toast(t('app.contact.unavailable'));
    } catch (error) {
      toast(errorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Tap
      accessibilityRole="button"
      accessibilityLabel={`${t('master.call')} — ${name}`}
      disabled={busy}
      feedback="scale"
      haptic
      hitSlop={touchSlop(SIZE, SIZE)}
      onPress={() => requireAuth('reveal-phone', () => void reveal())}
      style={[styles.button, { backgroundColor: colors.accentSoft }]}
    >
      {busy ? <ActivityIndicator color={colors.accentText} /> : <Phone size={icon.size.md} color={colors.accentText} />}
    </Tap>
  );
}

const styles = StyleSheet.create({
  button: { width: SIZE, height: SIZE, borderRadius: SIZE / 2, alignItems: 'center', justifyContent: 'center' },
});
