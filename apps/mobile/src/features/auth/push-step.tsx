import { Check } from 'lucide-react-native';
import { View } from 'react-native';
import { useTranslations } from 'use-intl';
import { useViewer } from '@/entities/session';
import { usePushPermission } from '@/features/notifications';
import { usePrefs } from '@/shared/store/prefs';
import { icon, makeStyles, radius, space, useColors } from '@/shared/theme';
import { Button, Text } from '@/shared/ui';
import { AuthStep } from './auth-step';
import { useFinishAuth } from './use-complete-sign-in';

export function PushStep() {
  const t = useTranslations('app.auth');
  const colors = useColors();
  const styles = useStyles();
  const viewer = useViewer();
  const finish = useFinishAuth();
  const push = usePushPermission();
  const perks = viewer?.role === 'MASTER' ? [t('pushMaster.nearby'), t('pushMaster.approved')] : [t('pushUser.approved'), t('pushUser.expiring')];

  const done = async (enable: boolean) => {
    usePrefs.getState().markPushAsked();
    if (enable) await push.request();
    finish(viewer);
  };

  return (
    <AuthStep
      title={t('pushTitle')}
      footer={
        <>
          <Button label={t('pushEnable')} block onPress={() => void done(true)} />
          <Button label={t('pushLater')} variant="ghost" block onPress={() => void done(false)} />
        </>
      }
    >
      <View style={styles.list}>
        {perks.map((perk) => (
          <View key={perk} style={styles.row}>
            <View style={styles.check}>
              <Check size={icon.size.sm} color={colors.ok} strokeWidth={icon.stroke.strong} />
            </View>
            <Text variant="bodyLarge" style={styles.text}>
              {perk}
            </Text>
          </View>
        ))}
      </View>
    </AuthStep>
  );
}

const useStyles = makeStyles((colors) => ({
  list: { gap: space[3.5] },
  row: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space[3] },
  check: { width: 28, height: 28, borderRadius: radius.pill, backgroundColor: colors.okSoft, alignItems: 'center' as const, justifyContent: 'center' as const },
  text: { flex: 1 },
}));
