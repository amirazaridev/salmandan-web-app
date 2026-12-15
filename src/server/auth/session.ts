import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import {
  signSessionToken,
  tokenLifetimeSeconds,
  verifySessionToken,
} from "@/server/auth/jwt";
import { toSessionUser } from "@/server/auth/user.mapper";
import {
  clearTokenCookie,
  getToken,
  setTokenCookie,
} from "@/server/auth/session-cookie";
import {
  createSession,
  findActiveSession,
  revokeSession,
} from "@/server/repositories/session.repository";
import { findUserById } from "@/server/repositories/user.repository";
import { AUTH_MESSAGES } from "@/shared/constants/messages";
import { ROUTES } from "@/shared/constants/routes";
import type { SessionUser } from "@/shared/types/session-user";

export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = await getToken();
  if (!token) return null;

  const payload = await verifySessionToken(token);
  if (!payload) return null;

  const session = await findActiveSession(payload.sessionId);
  if (!session || session.userId !== payload.userId) return null;

  const user = await findUserById(session.userId);
  return user ? toSessionUser(user) : null;
});

export const getCurrentUserName = cache(async (): Promise<string | null> => {
  const user = await getCurrentUser();
  return user?.name ?? null;
});

export async function startSession(userId: number): Promise<void> {
  const expiresAt = new Date(Date.now() + tokenLifetimeSeconds() * 1000);
  const session = await createSession(userId, expiresAt);
  const token = await signSessionToken(userId, session.id);

  await setTokenCookie(token);
}

export async function endSession(): Promise<void> {
  const token = await getToken();

  if (token) {
    const payload = await verifySessionToken(token);
    if (payload) await revokeSession(payload.sessionId);
  }

  await clearTokenCookie();
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) return redirect(ROUTES.login);

  return user;
}

export async function redirectIfAuthenticated(): Promise<void> {
  const token = await getToken();
  if (!token) return;

  if (!(await verifySessionToken(token))) return;

  redirect(ROUTES.home);
}

export type UnauthorizedError = {
  ok: false;
  message: string;
  unauthorized: true;
};

export type RequiredUserResult =
  { ok: true; user: SessionUser } | { ok: false; error: UnauthorizedError };

export async function getRequiredUser(): Promise<RequiredUserResult> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      ok: false,
      error: {
        ok: false,
        message: AUTH_MESSAGES.sessionExpired,
        unauthorized: true,
      },
    };
  }

  return { ok: true, user };
}
