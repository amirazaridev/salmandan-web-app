import { NextResponse } from "next/server";

import { apiOrigin } from "@/shared/lib/api-server";

/**
 * BFF image proxy: /api/images/education/zisti.png
 * -> <backend-origin>/images/education/zisti.png
 * Only the four whitelisted education PNGs are allowed (no SSRF surface).
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  const relative = path.join("/");

  if (
    !relative.startsWith("education/") ||
    !/^education\/[a-z]+\.png$/.test(relative)
  ) {
    return new NextResponse(null, { status: 404 });
  }

  try {
    const upstream = await fetch(`${apiOrigin()}/images/${relative}`, {
      cache: "force-cache",
    });

    if (!upstream.ok || !upstream.body) {
      return new NextResponse(null, { status: 404 });
    }

    return new NextResponse(upstream.body, {
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse(null, { status: 502 });
  }
}
