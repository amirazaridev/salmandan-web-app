import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { TOKEN_COOKIE, tokenCookieOptions } from "@/shared/lib/auth-cookie";

export { TOKEN_COOKIE } from "@/shared/lib/auth-cookie";

/**
 * Route Handler that drops a rejected token and sends the user back to /login.
 * Server Components may only read cookies, so clearing a stale token during
 * render has to happen here instead of inside `redirectIfAuthenticated`.
 */
export const SESSION_EXPIRED_PATH = "/api/auth/session-expired";

export async function setTokenCookie(
  token: string,
  options: { maxAge?: number } = {},
): Promise<void> {
  const store = await cookies();
  store.set(TOKEN_COOKIE, token, tokenCookieOptions(options.maxAge));
}

export function apiBaseUrl(): string {
  const raw = process.env.INTERNAL_API_URL ?? "http://localhost:8000/api";
  return raw.replace(/\/+$/, "");
}

export function apiOrigin(): string {
  return apiBaseUrl().replace(/\/api$/, "");
}

export async function getToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(TOKEN_COOKIE)?.value ?? null;
}

export async function clearTokenCookie(): Promise<void> {
  await setTokenCookie("", { maxAge: 0 });
}

export type ApiEnvelope<T> = {
  message: string;
  data: T;
};

export class ApiError extends Error {
  readonly status: number;
  readonly errors?: Record<string, string[]>;

  constructor(status: number, message: string, errors?: Record<string, string[]>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<ApiEnvelope<T>> {
  const token = await getToken();
  const headers = new Headers(init.headers);

  headers.set("Accept", "application/json");
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const suffix = path.startsWith("/") ? path : `/${path}`;
  const response = await fetch(`${apiBaseUrl()}${suffix}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  const payload = (await response.json().catch(() => ({}))) as {
    message?: string;
    data?: T;
    errors?: Record<string, string[]>;
  };

  if (!response.ok) {
    throw new ApiError(
      response.status,
      payload.message ?? "ارتباط با سرور برقرار نشد.",
      payload.errors,
    );
  }

  return {
    message: payload.message ?? "",
    data: payload.data as T,
  };
}

export async function redirectIfAuthenticated(): Promise<void> {
  if (!(await getToken())) return;

  try {
    await apiFetch("/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect(SESSION_EXPIRED_PATH);
    }
    return;
  }

  redirect("/dashboard");
}
