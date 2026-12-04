import { useCallback } from 'react';
import { currentLanguage, Language, useLanguageStore } from './language.store';
import { en } from './translations/en';
import { fr, TranslationKey } from './translations/fr';

export type TranslationParams = Record<string, string | number>;

const dictionaries: Record<Language, Record<TranslationKey, string>> = { fr, en };

export const hasTranslation = (key: string): key is TranslationKey => key in fr;

const format = (template: string, params?: TranslationParams) =>
  params
    ? template.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in params ? String(params[name]) : match,
      )
    : template;

/** Traduction hors composant React (messages d'erreur, view-models). */
export const translate = (key: TranslationKey, params?: TranslationParams, language?: Language) =>
  format(dictionaries[language ?? currentLanguage()][key], params);

/** Hook des écrans : renvoie t(), recalculé quand la langue change. */
export const useTranslation = () => {
  const language = useLanguageStore((state) => state.language);
  const t = useCallback(
    (key: TranslationKey, params?: TranslationParams) => translate(key, params, language),
    [language],
  );
  return { t, language };
};
