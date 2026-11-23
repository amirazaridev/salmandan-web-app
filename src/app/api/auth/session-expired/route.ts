import { NextResponse } from "next/server";

import { TOKEN_COOKIE, tokenCookieOptions } from "@/shared/lib/auth-cookie";

/**
 * Clears a token the API rejected and returns the user to the login page.
 *
 * Cookies can only be written in a Server Action or a Route Handler, so Server
 * Components redirect here (see `redirectIfAuthenticated`) instead of calling
 * `cookies().set()` during render.
 *
 * The `Location` is relative on purpose: inside Docker, `request.url` points at
 * the address Next is bound to (0.0.0.0), which would send the browser to a
 * different origin than the one it is already on.
 */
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
