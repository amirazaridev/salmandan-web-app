import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const TOKEN_COOKIE = "salmandan_token";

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
  const store = await cookies();
  store.set(TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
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

/**
 * Guard for guest-only routes (landing, login, signup). Sends an authenticated
 * user to the dashboard. The session is validated against the API rather than
 * trusting the cookie alone: a stale token would otherwise bounce the user
 * between /login and /dashboard forever, since the dashboard redirects back to
 * /login on 401. On 401 the stale cookie is cleared; if the API is unreachable
 * we fail open and render the guest page instead of redirecting.
 */
export async function redirectIfAuthenticated(): Promise<void> {
  if (!(await getToken())) return;

  try {
    await apiFetch("/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      await clearTokenCookie();
    }
    return;
  }

  redirect("/dashboard");
}
