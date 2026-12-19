import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
// Only place allowed to call getToken, see eslint.config.mjs (no-restricted-imports).
// eslint-disable-next-line no-restricted-imports
import { getToken } from "next-auth/jwt"

import { readSecret, reportMissingSecret } from "@/lib/env"

export default async function proxy(req: NextRequest) {
  // No fallback (fail closed): if the secret is missing or whitespace-only,
  // reject before any token is read. getToken gets the checked secret
  // explicitly, otherwise it would take the raw value from process.env.
  // withAuth is deliberately not used: it also reads the secret itself.
  const secret = readSecret("NEXTAUTH_SECRET")

  if (!secret) {
    reportMissingSecret("NEXTAUTH_SECRET")
    return new NextResponse("Server configuration error", { status: 500 })
  }

  const token = await getToken({ req, secret })
  const isAuth = !!token
  const isAuthPage =
    req.nextUrl.pathname.startsWith("/login") || req.nextUrl.pathname.startsWith("/register")
  const isAccountPage = req.nextUrl.pathname.startsWith("/account")

  if (isAuthPage) {
    if (isAuth) {
      const destination = token?.role === "Admin" ? "/dashboard" : "/account"
      return NextResponse.redirect(new URL(destination, req.url))
    }
    return NextResponse.next()
  }

  if (isAccountPage && !isAuth) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  if (req.nextUrl.pathname.startsWith("/dashboard")) {
    if (!isAuth) {
      return NextResponse.redirect(new URL("/login", req.url))
    }

    if (token?.role !== "Admin") {
      return NextResponse.redirect(new URL("/", req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register", "/account"],
}
