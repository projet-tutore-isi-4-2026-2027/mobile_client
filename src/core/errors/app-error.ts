type ErrorExtra = {
  remainingAttempts?: number;
  retryAfterSeconds?: number;
};

export class AppError extends Error {
  constructor(
    public code: string,
    public status = 0,
    public extra: ErrorExtra = {},
  ) {
    super(code);
  }
}
