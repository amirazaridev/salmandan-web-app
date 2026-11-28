"use server";

import { revalidatePath } from "next/cache";

import {
  ApiError,
  apiFetch,
  clearTokenCookie,
} from "@/server/http/api-server";
import type { ApiArticle } from "@/features/education/lib/api";

export type UpdateProgressResult = {
  ok: boolean;
  message?: string;
  unauthorized?: boolean;
};

export async function updateProgressAction(
  slug: string,
  progress: number,
): Promise<UpdateProgressResult> {
  if (!slug || typeof slug !== "string") {
    return { ok: false, message: "مقاله معتبر نیست." };
  }

  if (
    !Number.isInteger(progress) ||
    progress < 0 ||
    progress > 100
  ) {
    return {
      ok: false,
      message: "پیشرفت باید عدد صحیحی بین ۰ تا ۱۰۰ باشد.",
    };
  }

  try {
    const result = await apiFetch<ApiArticle>(
      `/articles/${encodeURIComponent(slug)}/progress`,
      {
        method: "PATCH",
        body: JSON.stringify({ progress }),
      },
    );

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/education");
    revalidatePath(`/dashboard/education/${slug}`);

    return { ok: true, message: result.message };
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401) {
        await clearTokenCookie();
        return {
          ok: false,
          message: "نشست شما منقضی شد. لطفاً دوباره وارد شوید.",
          unauthorized: true,
        };
      }
      return { ok: false, message: error.message };
    }

    return { ok: false, message: "ذخیره پیشرفت با خطا مواجه شد." };
  }
}
