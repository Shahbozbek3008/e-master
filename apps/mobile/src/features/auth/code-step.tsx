import { formatDuration, maskPhoneInput } from '@e-master/api';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslations } from 'use-intl';
import { api, isApiError, useErrorMessage } from '@/shared/api';
import { haptics } from '@/shared/lib/haptics';
import { useCountdown } from '@/shared/lib/use-countdown';
import { space } from '@/shared/theme';
import { Button, Text, toast } from '@/shared/ui';
import { AuthStep } from './auth-step';
import { CodeInput } from './code-input';
import { linkedGoogleTicket, useAuthFlow } from './flow-store';
import { useCompleteSignIn } from './use-complete-sign-in';

const CODE_LENGTH = 6;

export function CodeStep() {
  const t = useTranslations();
  const errorMessage = useErrorMessage();
  const { phone, resendIn, setCode, resent } = useAuthFlow();
  const complete = useCompleteSignIn();
  const countdown = useCountdown(resendIn);
  const [value, setValue] = useState('');
  const [error, setError] = useState<string>();

  const verify = useMutation({
    mutationFn: (code: string) => api().auth.verifyOtp({ phone, code, googleTicket: linkedGoogleTicket() }),
    onSuccess: async (result, code) => {
      if (result.needsRole) {
        setCode(code);
        router.push('/auth/role');
        return;
      }
      if (result.token && result.user) await complete(result.token, result.user, false);
    },
    onError: (failure) => {
      haptics.error();
      setValue('');
      if (isApiError(failure)) setError(errorMessage(failure));
      else toast(errorMessage(failure));
    },
  });

  const resend = useMutation({
    mutationFn: () => api().auth.requestOtp({ phone }),
    onSuccess: (result) => {
      resent(result.resendIn);
      countdown.restart(result.resendIn);
    },
    onError: (failure) => toast(errorMessage(failure)),
  });

  const change = (next: string) => {
    setError(undefined);
    setValue(next);
    if (next.length === CODE_LENGTH) verify.mutate(next);
  };

  return (
    <AuthStep
      title={t('app.auth.codeTitle')}
      text={t('auth.codeDescription', { phone: maskPhoneInput(phone) })}
      footer={
        countdown.left > 0 ? (
          <Text variant="callout" tone="fg3" align="center" tabular>
            {t('auth.resendIn', { time: formatDuration(countdown.left) })}
          </Text>
        ) : (
          <Button label={t('auth.resend')} variant="ghost" block loading={resend.isPending} onPress={() => resend.mutate()} />
        )
      }
    >
      <View style={{ gap: space[2.5] }}>
        <CodeInput length={CODE_LENGTH} value={value} onChange={change} error={!!error} label={t('auth.codeLabel')} disabled={verify.isPending} />
        {error && (
          <Text variant="footnote" tone="bad" accessibilityLiveRegion="polite">
            {error}
          </Text>
        )}
      </View>
      <Button label={t('auth.changePhone')} variant="ghost" compact onPress={() => router.back()} style={{ alignSelf: 'flex-start', marginLeft: -space[3] }} />
    </AuthStep>
  );
}
