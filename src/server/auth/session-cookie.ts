import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { TOKEN_COOKIE, tokenCookieOptions } from "@/server/auth/auth-cookie";
import { tokenLifetimeSeconds, verifySessionToken } from "@/server/auth/jwt";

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

export async function redirectIfAuthenticated(): Promise<void> {
  const token = await getToken();
  if (!token) return;

  if (!(await verifySessionToken(token))) {
    return redirect("/api/auth/clear-session");
  }

  redirect("/dashboard");
}
