import { NextResponse } from "next/server"
import { createHash } from "node:crypto"

import { requireAdmin } from "@/lib/authz"
import prisma from "@/lib/db"
import { readSecret, reportMissingSecret } from "@/lib/env"
import { PAGEVIEW_RATE_LIMIT } from "@/lib/rate-limit"
import { checkRateLimit, getRequestIp, rateLimitExceeded } from "@/lib/rate-limit-store"

type DateRangeFilter = {
  gte?: Date
  lte?: Date
}

interface PageViewWhereInput {
  createdAt?: DateRangeFilter
  path?: string
}

export async function POST(req: Request) {
  try {
    const rateLimit = await checkRateLimit(req, PAGEVIEW_RATE_LIMIT)

    if (!rateLimit.allowed) {
      return rateLimitExceeded(rateLimit)
    }

    const data = await req.json()
    const { path, userAgent, referrer, consentGranted } = data

    if (!consentGranted) {
      return new NextResponse(null, { status: 204 })
    }

    if (!path || typeof path !== "string") {
      return NextResponse.json({ error: "Invalid path" }, { status: 400 })
    }

    // Same address as the rate limit uses; the first x-forwarded-for entry could be forged.
    const clientIp = getRequestIp(req)
    const ip = clientIp === "unknown" ? null : clientIp
    // No fallback: without a salt the hash of an IPv4 address is brute-force
    // reversible. If IP_HASH_SALT is missing, no hash is stored and it is logged.
    const ipHashSalt = readSecret("IP_HASH_SALT")
    if (!ipHashSalt) {
      reportMissingSecret("IP_HASH_SALT")
    }
    const ipHash =
      ip && ipHashSalt ? createHash("sha256").update(`${ipHashSalt}${ip}`).digest("hex") : null

    const pageView = await prisma.pageView.create({
      data: {
        path,
        userAgent,
        ipAddress: ipHash,
        referrer,
      },
    })

    return NextResponse.json({ success: true, id: pageView.id })
  } catch (error) {
    console.error("Error tracking page view:", error)
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
  }
}

export async function GET(req: Request) {
  try {
    const auth = await requireAdmin()

    if (!auth.ok) {
      return auth.response
    }

    const { searchParams } = new URL(req.url)
    const path = searchParams.get("path")
    const period = searchParams.get("period") || "30" // Default to 30 days
    const periodDays = Number.parseInt(period)

    const periodEndDate = new Date()
    const periodStartDate = new Date()
    periodStartDate.setDate(periodStartDate.getDate() - periodDays)

    const whereClause: PageViewWhereInput = {
      createdAt: {
        gte: periodStartDate,
        lte: periodEndDate,
      },
      path: path ?? undefined,
    }

    const totalViews = await prisma.pageView.count({
      where: whereClause,
    })

    const uniqueVisitorRows = await prisma.pageView.groupBy({
      by: ["ipAddress"],
      where: {
        ...whereClause,
        ipAddress: { not: null },
      },
    })

    const uniqueVisitors = uniqueVisitorRows.length

    return NextResponse.json({
      totalViews,
      uniqueVisitors,
      period: periodDays,
    })
  } catch (error) {
    console.error("Error getting page view statistics:", error)
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
  }
}
