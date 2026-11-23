/**
 * Shared token-cookie definition. Kept in a module that does not import
 * `next/headers`, so Route Handlers can reuse the exact same options when they
 * clear the cookie (writing cookies is only allowed in Server Actions and
 * Route Handlers, never while a Server Component renders).
 */
export const TOKEN_COOKIE = "salmandan_token";

export const TOKEN_MAX_AGE = 60 * 60 * 24 * 30;

export function tokenCookieOptions(maxAge: number = TOKEN_MAX_AGE) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
