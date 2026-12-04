import { AppError } from '@/core/errors/app-error';
import type { GoogleIdentity } from '../../application/ports/google-identity.port';

/** Utilisé quand le module natif Google Sign-In n'est pas dans le build (Expo Go). */
export class UnavailableGoogleIdentity implements GoogleIdentity {
  async getIdToken(): Promise<string> {
    throw new AppError('GOOGLE_UNAVAILABLE');
  }

  async signOut(): Promise<void> {}
}
