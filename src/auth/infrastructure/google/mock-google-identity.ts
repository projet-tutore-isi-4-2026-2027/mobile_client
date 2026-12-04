import type { GoogleIdentity } from '../../application/ports/google-identity.port';

/** Jeton factice accepté par identity en profil local (fake:<sub>:<email>). */
export class MockGoogleIdentity implements GoogleIdentity {
  async getIdToken(): Promise<string> {
    return 'fake:mock-driver:driver@test.com';
  }

  async signOut(): Promise<void> {}
}
