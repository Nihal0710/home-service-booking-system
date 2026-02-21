import { NextResponse } from "next/server"
import { getStats } from "@/lib/db"
import { getAuthFromCookie } from "@/lib/auth"

export async function GET() {
  const auth = await getAuthFromCookie()
  if (!auth || auth.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  return NextResponse.json({ stats: getStats() })
}
