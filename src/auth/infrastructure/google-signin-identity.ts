import { GoogleSignin, isErrorWithCode, statusCodes } from '@react-native-google-signin/google-signin';
import { AppError } from '../../core/errors/app-error';
import { GoogleIdentity } from '../application/ports/google-identity.port';

export class GoogleSigninIdentity implements GoogleIdentity {
  constructor() {
    GoogleSignin.configure({ webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID });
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
      console.warn('Google Sign-In error', error);
      if (isErrorWithCode(error) && error.code === statusCodes.SIGN_IN_CANCELLED) {
        throw new AppError('GOOGLE_CANCELLED');
      }
      throw new AppError('GOOGLE_FAILED');
    }
  }
}
