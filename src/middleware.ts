import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const PUBLIC_PATHS = ["/login", "/signup"];

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_KEY!
);

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  /* ---------- Public pages ---------- */
  if (PUBLIC_PATHS.includes(pathname)) {
    return NextResponse.next();
  }

  /* ---------- Only protect dashboard ---------- */
  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const role = payload.role as string;

    /* ---------- Allow dashboard root for ALL ---------- */
    if (pathname === "/dashboard") {
      return NextResponse.next();
    }

    /* ---------- Role-based protection ---------- */
    if (
      pathname.startsWith("/dashboard/admin") &&
      role !== "COMPANY_ADMIN"
    ) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    if (
      pathname.startsWith("/dashboard/team-head") &&
      role !== "TEAM_HEAD"
    ) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    if (
      pathname.startsWith("/dashboard/developer") &&
      role !== "DEVELOPER"
    ) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  } catch (err) {
    console.error("JWT VERIFY FAILED", err);
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
