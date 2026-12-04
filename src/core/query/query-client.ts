import { QueryClient } from '@tanstack/react-query';
import { AppError } from '../errors/app-error';

/** Données venant du serveur (22.4) : un seul QueryClient pour toute l'application. */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      // Une erreur métier (4xx) ne se corrige pas en réessayant
      retry: (failureCount, error) =>
        failureCount < 2 &&
        !(error instanceof AppError && error.status >= 400 && error.status < 500),
    },
  },
});
