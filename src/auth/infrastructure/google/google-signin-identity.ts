import {
  GoogleSignin,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { env } from '@/core/config/env';
import { AppError } from '@/core/errors/app-error';
import type { GoogleIdentity } from '../../application/ports/google-identity.port';

/** Google Sign-In natif (module natif : nécessite le build de développement). */
export class GoogleSigninIdentity implements GoogleIdentity {
  constructor() {
    GoogleSignin.configure({ webClientId: env.googleWebClientId });
  }

  async getIdToken(): Promise<string> {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (response.type !== 'success' || !response.data.idToken) {
        throw new AppError('GOOGLE_CANCELLED');
      }
      return response.data.idToken;
    } catch (error) {
      if (error instanceof AppError) throw error;
      if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED) {
        throw new AppError('GOOGLE_CANCELLED');
      }
      throw new AppError('GOOGLE_FAILED');
    }
  }

  async signOut(): Promise<void> {
    await GoogleSignin.signOut();
  }
}
