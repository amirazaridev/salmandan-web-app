import "server-only";

import { cache } from "react";

import { getToken } from "@/shared/lib/api-server";
import { verifySessionToken } from "@/shared/lib/jwt";
import { findUserById, toApiUser } from "@/shared/lib/users";
import type { ApiUser } from "@/shared/types/api-user";

export const getCurrentUser = cache(async (): Promise<ApiUser | null> => {
  const token = await getToken();
  if (!token) return null;

  const session = await verifySessionToken(token);
  if (!session) return null;

  const user = await findUserById(session.userId);
  return user ? toApiUser(user) : null;
});

export const getCurrentUserName = cache(async (): Promise<string | null> => {
  const user = await getCurrentUser();
  return user?.name ?? null;
});
