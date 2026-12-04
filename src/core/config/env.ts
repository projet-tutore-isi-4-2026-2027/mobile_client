/**
 * Configuration du client, lue dans les variables EXPO_PUBLIC_* (voir .env.example).
 * Le mobile n'appelle que la passerelle API (architecture 22.7) : une seule adresse.
 */
const gatewayUrl = (process.env.EXPO_PUBLIC_GATEWAY_URL ?? 'http://10.0.2.2:8080').replace(
  /\/+$/,
  '',
);

export const env = {
  /** Adresse de la passerelle, sans /api/v1 (en local depuis l'émulateur Android : http://10.0.2.2:8080). */
  gatewayUrl,
  /** Préfixe de toutes les routes publiques. */
  apiBaseUrl: `${gatewayUrl}/api/v1`,
  /** true : adaptateurs factices, sans serveur. */
  useMock: process.env.EXPO_PUBLIC_USE_MOCK === 'true',
  /** Client OAuth « Web » utilisé par Google Sign-In pour obtenir l'idToken. */
  googleWebClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
};
