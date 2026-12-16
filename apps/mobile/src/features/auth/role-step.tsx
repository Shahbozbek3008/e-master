import type { Role } from '@e-master/api';
import { useMutation } from '@tanstack/react-query';
import { House, Wrench, type LucideIcon } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslations } from 'use-intl';
import { api, useErrorMessage } from '@/shared/api';
import { haptics } from '@/shared/lib/haptics';
import { icon, makeStyles, radius, space, surface, useColors } from '@/shared/theme';
import { Button, Tap, Text, toast } from '@/shared/ui';
import { AuthStep } from './auth-step';
import { linkedGoogleTicket, useAuthFlow } from './flow-store';
import { useCompleteSignIn } from './use-complete-sign-in';

type PublicRole = Exclude<Role, 'ADMIN'>;

const ROLES: { role: PublicRole; icon: LucideIcon; title: 'roleUser' | 'roleMaster'; hint: 'roleUserHint' | 'roleMasterHint' }[] = [
  { role: 'USER', icon: House, title: 'roleUser', hint: 'roleUserHint' },
  { role: 'MASTER', icon: Wrench, title: 'roleMaster', hint: 'roleMasterHint' },
];

export function RoleStep() {
  const t = useTranslations();
  const colors = useColors();
  const styles = useStyles();
  const errorMessage = useErrorMessage();
  const complete = useCompleteSignIn();
  const [role, setRole] = useState<PublicRole | null>(null);

  const submit = useMutation({
    mutationFn: (picked: PublicRole) => {
      const { phone, code } = useAuthFlow.getState();
      return api().auth.verifyOtp({ phone, code, role: picked, googleTicket: linkedGoogleTicket() });
    },
    onSuccess: async (result) => {
      if (result.token && result.user) await complete(result.token, result.user, true);
    },
    onError: (failure) => toast(errorMessage(failure)),
  });

  return (
    <AuthStep
      title={t('app.auth.roleTitle')}
      text={t('auth.roleDescription')}
      footer={<Button label={t('auth.continue')} block disabled={!role} loading={submit.isPending} onPress={() => role && submit.mutate(role)} />}
    >
      <View accessibilityRole="radiogroup" style={styles.list}>
        {ROLES.map(({ role: value, icon: Icon, title, hint }) => {
          const selected = value === role;
          return (
            <Tap
              key={value}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              feedback="scale"
              onPress={() => {
                haptics.selection();
                setRole(value);
              }}
              style={[styles.option, selected && styles.selected]}
            >
              <View style={[styles.icon, selected && styles.iconSelected]}>
                <Icon size={icon.size.xl} color={selected ? colors.onAccent : colors.fg2} />
              </View>
              <View style={styles.copy}>
                <Text variant="title" weight="semibold">
                  {t(`auth.${title}`)}
                </Text>
                <Text variant="footnote" tone="fg2">
                  {t(`auth.${hint}`)}
                </Text>
              </View>
              <View style={[styles.radio, selected && styles.radioOn]}>{selected && <View style={styles.radioDot} />}</View>
            </Tap>
          );
        })}
      </View>
    </AuthStep>
  );
}

const useStyles = makeStyles((colors) => ({
  list: { gap: space[3] },
  option: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space[3.5], padding: space[4], borderRadius: radius.xxl, ...surface(colors) },
  selected: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  icon: { width: 44, height: 44, borderRadius: radius.xl, backgroundColor: colors.s3, alignItems: 'center' as const, justifyContent: 'center' as const },
  iconSelected: { backgroundColor: colors.accent },
  copy: { flex: 1, gap: space[0.5] },
  radio: { width: 22, height: 22, borderRadius: radius.pill, borderWidth: 2, borderColor: colors.line2, alignItems: 'center' as const, justifyContent: 'center' as const },
  radioOn: { borderColor: colors.accent },
  radioDot: { width: 10, height: 10, borderRadius: radius.pill, backgroundColor: colors.accent },
}));
