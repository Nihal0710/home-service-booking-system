import { NextResponse } from "next/server"
import { getAuthFromCookie } from "@/lib/auth"

export async function GET() {
  const auth = await getAuthFromCookie()
  if (!auth) {
    return NextResponse.json({ user: null })
  }
  return NextResponse.json({ user: auth })
}
