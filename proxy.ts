import { NextRequest, NextResponse } from "next/server";
import { getUserProfile } from "./lib/actions/auth.actions";
import { Role } from "./types";

const PUBLIC_ROUTES = ["/"];
const AUTH_ROUTES = ["/auth/login"];
const PROTECTED_ROUTES = ["/events"];
const ADMIN_ROUTES = ["/admin"];

function isAuthenticated(request: NextRequest): boolean {
  return !!request.cookies.get("accessToken")?.value;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authenticated = isAuthenticated(request);
  const user = await getUserProfile();
  const isAdmin = user?.role === Role.ADMIN || user?.role === Role.TEACHER;

  console.log(user);
  console.log(isAdmin);

  
  if (AUTH_ROUTES.some((route) => pathname.startsWith(route))) {
    if (authenticated) {
      return NextResponse.redirect(
        new URL(isAdmin ? "/admin/dashboard" : "/events", request.url),
      );
    }
    return NextResponse.next();
  }

  
  if (PROTECTED_ROUTES.some((route) => pathname.startsWith(route))) {
    if (!authenticated) {
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (isAdmin) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
    return NextResponse.next();
  }

  
  if (ADMIN_ROUTES.some((route) => pathname.startsWith(route))) {
    if (!authenticated) {
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (!isAdmin) {
      return NextResponse.redirect(new URL("/events", request.url));
    }
    return NextResponse.next();
  }

  
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
