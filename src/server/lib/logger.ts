import "server-only";

type LogContext = Record<string, unknown>;

function describe(error: unknown): unknown {
  if (error instanceof Error) {
    return { name: error.name, message: error.message, stack: error.stack };
  }

  return error;
}

export function logError(
  scope: string,
  error: unknown,
  context?: LogContext,
): void {
  console.error(`[${scope}]`, describe(error), context ?? {});
}

export function logWarn(
  scope: string,
  message: string,
  context?: LogContext,
): void {
  console.warn(`[${scope}] ${message}`, context ?? {});
}

/** Masks a national code so logs never contain the full identifier. */
export function maskNationalCode(code: string): string {
  if (code.length <= 4) return "****";
  return `${code.slice(0, 3)}****${code.slice(-2)}`;
}
