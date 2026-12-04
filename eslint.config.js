// Lint du client mobile : règles Expo, règles de dépendance entre couches (architecture 22.2),
// puis désactivation des règles de mise en forme laissées à Prettier.
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');
const boundaries = require('eslint-plugin-boundaries');

const sameContext = { context: '{{ from.element.captured.context }}' };

/** Autorise les dépendances vers ces types d'éléments du même contexte. */
const toSameContext = (...types) =>
  types.map((type) => ({ to: { element: { type, captured: sameContext } } }));
const toCore = { to: { element: { type: 'core' } } };
const toAnyContextApi = { to: { element: { type: 'context-api' } } };

/** Bibliothèques interdites dans domain et application : pas de React, d'Expo, de réseau ni de stockage. */
const frameworkImports = {
  patterns: [
    {
      group: [
        'react',
        'react-*',
        'react-native*',
        'expo',
        'expo-*',
        '@expo/*',
        'zustand',
        '@tanstack/*',
      ],
      message: 'domain et application ne dépendent d’aucun framework (architecture 22.2).',
    },
  ],
};

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'generated/*', 'android/*', 'ios/*', '.expo/*', 'node_modules/*'],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'import/resolver': { typescript: { alwaysTryTypes: true, project: './tsconfig.json' } },
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app', partialMatch: false },
        { type: 'core', pattern: 'src/core', partialMatch: false },
        { type: 'context-api', pattern: 'src/*/api', partialMatch: false, capture: ['context'] },
        { type: 'domain', pattern: 'src/*/domain', partialMatch: false, capture: ['context'] },
        {
          type: 'application',
          pattern: 'src/*/application',
          partialMatch: false,
          capture: ['context'],
        },
        {
          type: 'infrastructure',
          pattern: 'src/*/infrastructure',
          partialMatch: false,
          capture: ['context'],
        },
        {
          type: 'presentation',
          pattern: 'src/*/presentation',
          partialMatch: false,
          capture: ['context'],
        },
        // Fichiers à la racine d'un contexte : <contexte>.module.ts (assemblage des ports et adaptateurs)
        { type: 'module', pattern: 'src/*', partialMatch: false, capture: ['context'] },
      ],
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [
            { from: { element: { type: 'core' } }, allow: [toCore] },
            { from: { element: { type: 'domain' } }, allow: [...toSameContext('domain')] },
            {
              from: { element: { type: 'application' } },
              allow: [...toSameContext('application', 'domain'), toCore, toAnyContextApi],
            },
            {
              from: { element: { type: 'infrastructure' } },
              allow: [...toSameContext('infrastructure', 'application', 'domain'), toCore],
            },
            {
              from: { element: { type: 'presentation' } },
              allow: [
                ...toSameContext('presentation', 'application', 'domain', 'module'),
                toCore,
                toAnyContextApi,
              ],
            },
            {
              from: { element: { type: 'module' } },
              allow: [
                ...toSameContext('presentation', 'application', 'domain', 'infrastructure'),
                toCore,
                toAnyContextApi,
              ],
            },
            {
              from: { element: { type: 'context-api' } },
              allow: [...toSameContext('presentation', 'application', 'domain', 'module')],
            },
            { from: { element: { type: 'app' } }, allow: [toCore, toAnyContextApi] },
          ],
        },
      ],
      'boundaries/no-unknown-files': 'error',
    },
  },
  {
    files: ['src/*/domain/**/*.ts', 'src/*/application/**/*.ts'],
    rules: { 'no-restricted-imports': ['error', frameworkImports] },
  },
  prettierConfig,
]);
