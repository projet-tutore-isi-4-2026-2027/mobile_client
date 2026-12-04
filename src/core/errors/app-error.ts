/** Erreur d'un champ, telle que renvoyée dans errors[] du format Problem Details. */
export type FieldError = {
  field: string;
  code: string;
};

export type AppErrorExtra = {
  retryAfterSeconds?: number;
  remainingAttempts?: number;
  fieldErrors?: FieldError[];
};

/**
 * Erreur connue du client. code est le champ code du Problem Details (21.1),
 * ou un code propre au téléphone (NETWORK_ERROR, INVALID_EMAIL...). status vaut 0 hors HTTP.
 */
export class AppError extends Error {
  constructor(
    public readonly code: string,
    public readonly status = 0,
    public readonly extra: AppErrorExtra = {},
  ) {
    super(code);
    this.name = 'AppError';
  }
}
