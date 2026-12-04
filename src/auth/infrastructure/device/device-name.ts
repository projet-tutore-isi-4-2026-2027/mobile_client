import * as Device from 'expo-device';

/** Nom de l'appareil gardé avec la session côté serveur (liste des appareils connectés), 100 caractères au plus. */
export const deviceName = (): string | undefined => {
  const name = [Device.manufacturer, Device.modelName].filter(Boolean).join(' ').trim();
  return name ? name.slice(0, 100) : undefined;
};
