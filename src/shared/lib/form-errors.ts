import type { ZodError } from "zod";

type ApiFieldErrors = Record<string, string | string[] | undefined>;

export function toFieldErrors(
  errors: ApiFieldErrors | null | undefined,
  fieldMap: Record<string, string> = {},
): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [field, value] of Object.entries(errors ?? {})) {
    const message = Array.isArray(value) ? value[0] : value;
    if (!message) continue;
    result[fieldMap[field] ?? field] = message;
  }

  return result;
}

export function toZodFieldErrors(error: ZodError): Record<string, string> {
  const result: Record<string, string> = {};

  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !result[field]) {
      result[field] = issue.message;
    }
  }

  return result;
}
