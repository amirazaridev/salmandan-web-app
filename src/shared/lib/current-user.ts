import { cache } from "react";

import { apiFetch, getToken } from "@/shared/lib/api-server";

/**
 * Returns the current user's display name for server-rendered layouts.
 * Cached per request so the layout and any other caller share one `/me` call.
 * Returns null when there is no session or the API is unavailable, so the
 * header can fall back to a neutral greeting instead of breaking the page.
 */
export const getCurrentUserName = cache(async (): Promise<string | null> => {
  if (!(await getToken())) return null;

  try {
    const { data } = await apiFetch<{
      name?: string | null;
      fullName?: string | null;
    }>("/me");
    const name = (data.name ?? data.fullName ?? "").trim();
    return name ? name : null;
  } catch {
    return null;
  }
});
