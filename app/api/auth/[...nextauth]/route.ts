import { NextResponse } from "next/server"
import NextAuth from "next-auth/next"

import { authOptions } from "@/lib/auth"
import { readSecret, reportMissingSecret } from "@/lib/env"

const nextAuthHandler = NextAuth(authOptions)

type RouteContext = { params: Promise<{ nextauth: string[] }> }

// Fail closed: without NEXTAUTH_SECRET no sessions are issued or verified.
// Checked per request so `next build` does not depend on the runtime value.
async function handler(req: Request, context: RouteContext) {
  if (!readSecret("NEXTAUTH_SECRET")) {
    reportMissingSecret("NEXTAUTH_SECRET")
    return NextResponse.json({ error: "Server configuration error" }, { status: 500 })
  }

  return nextAuthHandler(req, context)
}

export { handler as GET, handler as POST }
