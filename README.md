# LightWay Cameroon : application mobile du conducteur

React Native avec Expo (build de développement), TypeScript, Android uniquement.
L'organisation suit la section 22 du « Modèle d'architecture des microservices ».

## Démarrer

```bash
npm ci
cp .env.example .env          # adresse de la passerelle, mode factice, client Google
npx expo run:android          # premier lancement : construit le build de développement
npm start                     # lancements suivants
```

L'application n'appelle que la passerelle API (`EXPO_PUBLIC_GATEWAY_URL`, par défaut
`http://10.0.2.2:8080` depuis l'émulateur). Avec `EXPO_PUBLIC_USE_MOCK=true`, elle fonctionne sans
serveur (code `123456`, mot de passe `password123`).

## Vérifications (bloquantes en CI)

```bash
npm run lint          # ESLint, dont les règles de dépendance entre couches (eslint-plugin-boundaries)
npm run typecheck     # tsc --noEmit
npm run format:check  # Prettier
npm run check         # les trois
```

## Arborescence

```
src/
├── app/                 routes Expo Router (un fichier = un écran), n'importe que core/ et les <contexte>/api
├── core/                code transversal sans règle métier
│   ├── config/          variables EXPO_PUBLIC_*
│   ├── http/            client de la passerelle : jeton, rafraîchissement unique, Problem Details
│   ├── errors/          AppError et messages par code
│   ├── i18n/            langue (profil, sinon système), textes fr et en
│   ├── query/           QueryClient TanStack Query
│   ├── theme/, ui/      thème et composants communs
├── auth/                modèle allégé : connexion téléphone, e-mail, Google, mot de passe
│   ├── api/index.ts     seul point d'entrée pour les autres contextes
│   ├── application/     cas d'utilisation et ports
│   ├── infrastructure/  adaptateurs : api/, storage/, google/, device/
│   ├── presentation/    screens/, view-models/ (hooks MVVM), components/, state/
│   └── auth.module.ts   relie chaque port à son adaptateur
└── account/             modèle allégé : profil, langue, photo (même structure)
```

Règles de dépendance (vérifiées par le lint) : `presentation` et `infrastructure` dépendent de
`application`, qui dépend de `domain` ; un contexte n'importe d'un autre que son dossier `api/` ;
`domain` et `application` n'importent ni React, ni Expo, ni bibliothèque d'état.

## Services appelés

| Contexte | Route (via la passerelle, préfixe `/api/v1`)                                                                                                                                                                                                                                               |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| auth     | `POST /auth/phone/code`, `/auth/phone/verification`, `/auth/email/registration`, `/auth/email/verification-code`, `/auth/email/verification`, `/auth/email/login`, `/auth/google`, `/auth/tokens/refresh`, `/auth/logout`, `/auth/password-reset-requests` ; `PUT /identities/me/password` |
| account  | `GET` et `PATCH /accounts/me` (avec `If-Match`), `PUT` et `DELETE /accounts/me/photo`, `GET /accounts/{id}/photo`                                                                                                                                                                          |

## Conventions

- Code en anglais, noms du glossaire (section 20) ; fichiers en kebab-case (`login.screen.tsx`,
  `use-login.view-model.ts`, `http-auth-api.ts`).
- Messages affichés à partir du champ `code` des erreurs uniquement, en français et en anglais.
- Commits en Conventional Commits avec le contexte en portée : `feat(auth): add phone sign-in`.
