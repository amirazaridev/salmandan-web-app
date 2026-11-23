import { apiBaseUrl, setTokenCookie } from "@/shared/lib/api-server";
import { toFieldErrors } from "@/shared/lib/form-errors";

export type AuthResult = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
};

type AuthPayload = {
  message?: string;
  data?: { token?: string };
  errors?: Record<string, string | string[]>;
};

type AuthenticateOptions = {
  path: "/login" | "/register";
  body: Record<string, unknown>;
  successMessage: string;
  failureMessage: string;
  fieldMap?: Record<string, string>;
};

export async function authenticate(
  options: AuthenticateOptions,
): Promise<AuthResult> {
  let payload: AuthPayload;

  try {
    const response = await fetch(`${apiBaseUrl()}${options.path}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(options.body),
      cache: "no-store",
    });
    payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        ok: false,
        message: payload.message ?? options.failureMessage,
        errors: toFieldErrors(payload.errors, options.fieldMap),
      };
    }
  } catch {
    return { ok: false, message: "سرور API در دسترس نیست." };
  }

  const token = payload.data?.token;
  if (!token) {
    return { ok: false, message: "توکنی از سرور API دریافت نشد." };
  }

  await setTokenCookie(token);
  return { ok: true, message: payload.message ?? options.successMessage };
}
