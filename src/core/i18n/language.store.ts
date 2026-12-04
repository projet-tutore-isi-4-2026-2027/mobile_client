import { getLocales } from 'expo-localization';
import { create } from 'zustand';

export type Language = 'fr' | 'en';

export const SUPPORTED_LANGUAGES: Language[] = ['fr', 'en'];

export const isLanguage = (value: unknown): value is Language => value === 'fr' || value === 'en';

/** Langue du système si elle est prise en charge, sinon le français. */
const systemLanguage = (): Language => {
  const code = getLocales()[0]?.languageCode;
  return isLanguage(code) ? code : 'fr';
};

type LanguageState = {
  language: Language;
  setLanguage: (language: Language) => void;
};

/**
 * Langue affichée : celle du profil quand il est chargé (contexte account), sinon celle du système (22.3).
 * Elle est aussi envoyée dans Accept-Language et dans le champ locale des routes d'authentification.
 */
export const useLanguageStore = create<LanguageState>((set) => ({
  language: systemLanguage(),
  setLanguage: (language) => set({ language }),
}));

export const currentLanguage = (): Language => useLanguageStore.getState().language;
