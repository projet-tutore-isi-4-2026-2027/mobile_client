/** Prénom et nom : 1 à 50 caractères après retrait des espaces ; lettres, espaces, trait d'union, apostrophe. */
const NAME_PATTERN = /^[\p{L}][\p{L} '’-]{0,49}$/u;

export const normalizeName = (input: string): string | null => {
  const name = input.trim().replace(/\s+/g, ' ');
  return NAME_PATTERN.test(name) ? name : null;
};
