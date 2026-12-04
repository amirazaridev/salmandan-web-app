import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import { verifySessionToken } from "@/server/auth/jwt";
import { toSessionUser } from "@/server/auth/user.mapper";
import { getToken } from "@/server/auth/session-cookie";
import { findUserById } from "@/server/repositories/user.repository";
import type { SessionUser } from "@/shared/types/session-user";

export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = await getToken();
  if (!token) return null;

  const session = await verifySessionToken(token);
  if (!session) return null;

  const user = await findUserById(session.userId);
  return user ? toSessionUser(user) : null;
});

export const getCurrentUserName = cache(async (): Promise<string | null> => {
  const user = await getCurrentUser();
  return user?.name ?? null;
});

export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return user;
}
