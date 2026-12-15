import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { TOKEN_COOKIE } from "@/server/auth/auth-cookie";
import { verifySessionToken } from "@/server/auth/jwt";
import { ROUTES } from "@/shared/constants/routes";

const AUTH_ROUTES: string[] = [ROUTES.login, ROUTES.signup];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(TOKEN_COOKIE)?.value;

  const isDashboard = pathname.startsWith(ROUTES.home);
  const isAuthRoute = AUTH_ROUTES.includes(pathname);

  if (!isDashboard && !isAuthRoute) {
    return NextResponse.next();
  }

  if (isDashboard) {
    if (!token) {
      return NextResponse.redirect(new URL(ROUTES.login, request.url));
    }

    if (!(await verifySessionToken(token))) {
      const response = NextResponse.redirect(
        new URL(ROUTES.login, request.url),
      );
      response.cookies.delete(TOKEN_COOKIE);
      return response;
    }

    return NextResponse.next();
  }

  if (token && !(await verifySessionToken(token))) {
    const response = NextResponse.next();
    response.cookies.delete(TOKEN_COOKIE);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/signup"],
};
