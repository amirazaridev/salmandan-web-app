import { NextRequest, NextResponse } from "next/server";

import {
  ApiError,
  apiFetch,
  clearTokenCookie,
} from "@/shared/lib/api-server";
import type { ApiArticle } from "@/features/education/lib/api";

type ProgressBody = { progress?: number };

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const body = (await request.json().catch(() => ({}))) as ProgressBody;
  const progress = body.progress;

  if (!Number.isInteger(progress) || (progress as number) < 0 || (progress as number) > 100) {
    return NextResponse.json(
      { message: "پیشرفت باید عدد صحیحی بین ۰ تا ۱۰۰ باشد." },
      { status: 422 },
    );
  }

  try {
    const payload = await apiFetch<ApiArticle>(
      `/articles/${encodeURIComponent(slug)}/progress`,
      {
        method: "PATCH",
        body: JSON.stringify({ progress }),
      },
    );

    return NextResponse.json({ message: payload.message, data: payload.data });
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401) {
        await clearTokenCookie();
        return NextResponse.json(
          { message: "نشست شما منقضی شد. لطفاً دوباره وارد شوید." },
          { status: 401 },
        );
      }
      return NextResponse.json(
        { message: error.message, errors: error.errors },
        { status: error.status },
      );
    }

    return NextResponse.json(
      { message: "ذخیره پیشرفت با خطا مواجه شد." },
      { status: 502 },
    );
  }
}
