import { cookies } from "next/headers";

/** Cookie that holds the Sanctum token. It stays HttpOnly: only Next.js reads it. */
export const TOKEN_COOKIE = "salmandan_token";

/** Server-only API base. Never expose this value to the browser bundle. */
export function apiBaseUrl(): string {
  const raw = process.env.INTERNAL_API_URL ?? "http://localhost:8000/api";
  return raw.replace(/\/+$/, "");
}

/** Origin that also serves the article images (nginx static files). */
export function apiOrigin(): string {
  return apiBaseUrl().replace(/\/api$/, "");
}

export async function getToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(TOKEN_COOKIE)?.value ?? null;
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

/**
 * Server-side fetch to the Laravel API. Automatically attaches the Bearer
 * token from the HttpOnly cookie and always disables HTTP caching.
 */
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
