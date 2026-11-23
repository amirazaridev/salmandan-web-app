import { NextResponse } from "next/server";

import { TOKEN_COOKIE, tokenCookieOptions } from "@/shared/lib/auth-cookie";

export function GET() {
  const response = new NextResponse(null, {
    status: 307,
    headers: {
      Location: "/login",
      "Cache-Control": "no-store",
    },
  });

  response.cookies.set(TOKEN_COOKIE, "", tokenCookieOptions(0));

  return response;
}
