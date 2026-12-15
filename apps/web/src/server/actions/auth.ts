'use server';

import { ApiError, type OtpResult, type Role, type SessionUser } from '@e-master/api';
import { mockGoogleIdToken } from '@e-master/api/mock';
import { revalidatePath } from 'next/cache';
import { getApi, isMockApi } from '../api';
import { attempt } from '../result';
import { clearToken, writeToken } from '../session';

export type VerifyOutcome = { kind: 'signed-in'; user: SessionUser } | { kind: 'needs-role' };
export type GoogleOutcome = { kind: 'signed-in'; user: SessionUser } | { kind: 'needs-phone'; ticket: string; email: string };

export async function requestOtpAction(phone: string) {
  return attempt<OtpResult>(async () => (await getApi()).auth.requestOtp({ phone }));
}

export async function verifyOtpAction(input: { phone: string; code: string; role?: Exclude<Role, 'ADMIN'>; googleTicket?: string }) {
  return attempt<VerifyOutcome>(async () => {
    const result = await (await getApi()).auth.verifyOtp(input);
    if (result.needsRole || !result.token || !result.user) return { kind: 'needs-role' };
    await writeToken(result.token);
    revalidatePath('/', 'layout');
    return { kind: 'signed-in', user: result.user };
  });
}

export async function googleSignInAction(idToken: string | null) {
  return attempt<GoogleOutcome>(async () => {
    const token = idToken ?? (isMockApi ? mockGoogleIdToken() : null);
    if (!token) throw new ApiError(401, 'INVALID_TOKEN', 'Google sign-in is not configured');
    const result = await (await getApi()).auth.google({ idToken: token });
    if (result.ticket !== null) return { kind: 'needs-phone', ticket: result.ticket, email: result.email };
    await writeToken(result.token);
    revalidatePath('/', 'layout');
    return { kind: 'signed-in', user: result.user };
  });
}

export async function logoutAction() {
  await (await getApi()).auth.logout().catch(() => undefined);
  await clearToken();
  revalidatePath('/', 'layout');
}
