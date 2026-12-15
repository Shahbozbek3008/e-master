'use client';

import { phoneDigits, type SessionUser } from '@e-master/api';
import { Button, Form, notify, ResponsiveDialog } from '@e-master/ui';
import { useTranslations } from 'next-intl';
import { useEffect, useState, useTransition } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useRouter } from '@/i18n/navigation';
import { googleSignInAction, requestOtpAction, verifyOtpAction } from '@/server/actions/auth';
import { ROUTES } from '@/shared/routes';
import { useErrorMessage } from '@/shared/use-error-message';
import { useAuth } from './auth-context';
import { CODE_LENGTH, PHONE_LENGTH, type AuthStep, type AuthValues } from './auth-form';
import { CodeStep, PhoneStep, RoleStep } from './auth-steps';
import { GoogleButton, OrDivider } from './google-button';
import type { GoogleAuthConfig } from './google-config';

type GoogleLink = { ticket: string; email: string };

export function AuthDialog({ google }: { google: GoogleAuthConfig }) {
  const t = useTranslations('auth');
  const errorMessage = useErrorMessage();
  const router = useRouter();
  const { intent, closeAuth } = useAuth();
  const [step, setStep] = useState<AuthStep>('phone');
  const [resendIn, setResendIn] = useState(0);
  const [link, setLink] = useState<GoogleLink | null>(null);
  const [pending, startTransition] = useTransition();
  const form = useForm<AuthValues>({ defaultValues: { phone: '', code: '', role: 'USER' }, mode: 'onSubmit' });
  const [phone, code] = useWatch({ control: form.control, name: ['phone', 'code'] });
  const [seenIntent, setSeenIntent] = useState(intent);
  const open = intent !== null;

  if (intent !== seenIntent) {
    setSeenIntent(intent);
    if (intent) {
      setStep('phone');
      setLink(null);
    }
  }

  useEffect(() => {
    if (intent) form.reset({ phone: '', code: '', role: intent.role ?? 'USER' });
  }, [intent, form]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = window.setTimeout(() => setResendIn((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendIn]);

  const sendCode = () =>
    startTransition(async () => {
      const result = await requestOtpAction(phoneDigits(form.getValues('phone')));
      if (!result.ok) return form.setError('phone', { message: errorMessage(result) });
      form.resetField('code');
      setResendIn(result.data.resendIn);
      setStep('code');
    });

  const finish = (user: SessionUser) => {
    const master = user.role === 'MASTER';
    const next = master && intent?.next === ROUTES.postJob ? ROUTES.profile : intent?.next;
    closeAuth();
    notify(master ? t('welcomeMaster') : t('welcomeUser'));
    if (next) router.push(next);
    else router.refresh();
  };

  const verify = (values: AuthValues, withRole: boolean) =>
    startTransition(async () => {
      const result = await verifyOtpAction({ phone: phoneDigits(values.phone), code: values.code, role: withRole ? values.role : undefined, googleTicket: link?.ticket });
      if (!result.ok) return form.setError('code', { message: errorMessage(result) });
      if (result.data.kind === 'needs-role') return setStep('role');
      finish(result.data.user);
    });

  const signInWithGoogle = (idToken: string | null) =>
    startTransition(async () => {
      const result = await googleSignInAction(idToken);
      if (!result.ok) {
        notify(errorMessage(result));
        return;
      }
      if (result.data.kind === 'needs-phone') setLink({ ticket: result.data.ticket, email: result.data.email });
      else finish(result.data.user);
    });

  const submit = (values: AuthValues) => {
    if (step === 'phone') sendCode();
    if (step === 'code') verify(values, false);
    if (step === 'role') verify(values, true);
  };

  const ready =
    (step === 'phone' && phoneDigits(phone).length === PHONE_LENGTH) || (step === 'code' && code.length === CODE_LENGTH) || step === 'role';

  const copy = {
    phone: link
      ? { title: t('linkTitle'), description: t('linkDescription', { email: link.email }), action: t('sendCode') }
      : { title: t('phoneTitle'), description: t('phoneDescription'), action: t('sendCode') },
    code: { title: t('codeTitle'), description: t('codeDescription', { phone }), action: t('verify') },
    role: { title: t('roleTitle'), description: t('roleDescription'), action: t('continue') },
  }[step];

  return (
    <ResponsiveDialog open={open} onOpenChange={(value) => !value && closeAuth()} title={copy.title} description={copy.description}>
      <Form form={form} onSubmit={submit}>
        {step === 'phone' && <PhoneStep />}
        {step === 'code' && <CodeStep resendIn={resendIn} onResend={sendCode} onChangePhone={() => setStep('phone')} />}
        {step === 'role' && <RoleStep />}
        <Button
          type="submit"
          size="xl"
          block
          loading={pending}
          aria-disabled={!ready}
          className={step === 'role' ? 'mt-3.5' : 'mt-3 aria-disabled:opacity-45'}
        >
          {copy.action}
        </Button>
      </Form>
      {step === 'phone' && !link && google && (
        <>
          <OrDivider />
          <GoogleButton config={google} pending={pending} onCredential={signInWithGoogle} onError={() => notify(errorMessage({ code: 'INVALID_TOKEN' }))} />
        </>
      )}
    </ResponsiveDialog>
  );
}
