import { AppError } from '../../core/errors/app-error';
import { GoogleIdentity } from '../application/ports/google-identity.port';

export class UnavailableGoogleIdentity implements GoogleIdentity {
  async getIdToken(): Promise<string> {
    throw new AppError('GOOGLE_UNAVAILABLE');
  }
}
