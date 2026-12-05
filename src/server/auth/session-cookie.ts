import "server-only";

import { cookies } from "next/headers";

import { TOKEN_COOKIE, tokenCookieOptions } from "@/server/auth/auth-cookie";
import { tokenLifetimeSeconds } from "@/server/auth/jwt";

export { TOKEN_COOKIE } from "@/server/auth/auth-cookie";

export async function setTokenCookie(
  token: string,
  maxAge?: number,
): Promise<void> {
  const store = await cookies();
  store.set(
    TOKEN_COOKIE,
    token,
    tokenCookieOptions(maxAge ?? tokenLifetimeSeconds()),
  );
}

export async function getToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(TOKEN_COOKIE)?.value ?? null;
}

export async function clearTokenCookie(): Promise<void> {
  await setTokenCookie("", 0);
}
