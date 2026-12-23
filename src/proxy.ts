import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Fast, optimistic cookie check only. The authoritative guard is
// getSession() on the server (app/dashboard/page.tsx and later pages) plus
// the API server's verifyToken on every request.
const SESSION_COOKIES = [
  "better-auth.session_token",
  "better-auth.session_data",
  "__Secure-better-auth.session_token",
  "__Secure-better-auth.session_data",
];

export function proxy(request: NextRequest) {
  const hasSession = SESSION_COOKIES.some((name) =>
    Boolean(request.cookies.get(name)?.value),
  );
  if (hasSession) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", `${pathname}${search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/cart/:path*", "/checkout/:path*", "/orders/:path*", "/wishlist/:path*", "/assistant/:path*"],
};
