import { maskPhoneInput, phoneDigits } from '@e-master/api';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { useTranslations } from 'use-intl';
import { api, isApiError, useErrorMessage } from '@/shared/api';
import { Button, Text, TextField, toast } from '@/shared/ui';
import { Agreement } from './agreement';
import { AuthStep } from './auth-step';
import { useAuthFlow } from './flow-store';

const PHONE_LENGTH = 9;

export function PhoneStep() {
  const t = useTranslations();
  const errorMessage = useErrorMessage();
  const setPhone = useAuthFlow((state) => state.setPhone);
  const [value, setValue] = useState(() => maskPhoneInput(useAuthFlow.getState().phone));
  const [error, setError] = useState<string>();
  const digits = phoneDigits(value);

  const send = useMutation({
    mutationFn: () => api().auth.requestOtp({ phone: digits }),
    onSuccess: ({ resendIn }) => {
      setPhone(digits, resendIn);
      router.push('/auth/code');
    },
    onError: (failure) => (isApiError(failure) ? setError(errorMessage(failure)) : toast(errorMessage(failure))),
  });

  return (
    <AuthStep
      title={t('app.auth.phoneTitle')}
      text={t('app.auth.phoneText')}
      footer={
        <>
          <Button label={t('auth.sendCode')} block disabled={digits.length < PHONE_LENGTH} loading={send.isPending} onPress={() => send.mutate()} />
          <Agreement />
        </>
      }
    >
      <TextField
        label={t('auth.phoneLabel')}
        value={value}
        onChangeText={(text) => {
          setError(undefined);
          setValue(maskPhoneInput(text));
        }}
        error={error}
        autoFocus
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
        autoComplete="tel"
        placeholder="90 123 45 67"
        returnKeyType="done"
        onSubmitEditing={() => digits.length === PHONE_LENGTH && send.mutate()}
        prefix={
          <Text variant="bodyLarge" tone="fg2" tabular>
            +998
          </Text>
        }
      />
    </AuthStep>
  );
}
