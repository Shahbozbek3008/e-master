import { mockGoogleIdToken } from '@e-master/api/mock';
import { env } from '@/shared/config/env';

export const googleSignInAvailable = !!env.googleWebClientId || env.apiMode === 'mock';

export async function requestGoogleIdToken(): Promise<string | null> {
  if (!env.googleWebClientId) return mockGoogleIdToken();
  const { GoogleSignin, isErrorWithCode, isSuccessResponse, statusCodes } = await import('@react-native-google-signin/google-signin');
  GoogleSignin.configure({ webClientId: env.googleWebClientId, iosClientId: env.googleIosClientId ?? undefined });
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const response = await GoogleSignin.signIn();
    if (!isSuccessResponse(response)) return null;
    await GoogleSignin.signOut();
    return response.data.idToken;
  } catch (error) {
    if (isErrorWithCode(error) && (error.code === statusCodes.SIGN_IN_CANCELLED || error.code === statusCodes.IN_PROGRESS)) return null;
    throw error;
  }
}
