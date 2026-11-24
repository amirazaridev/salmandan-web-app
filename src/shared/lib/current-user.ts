import { cache } from "react";

import { apiFetch, getToken } from "@/shared/lib/api-server";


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
