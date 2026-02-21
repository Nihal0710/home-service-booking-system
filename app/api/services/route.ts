import { NextResponse } from "next/server"
import { getServices, createService } from "@/lib/db"
import { getAuthFromCookie } from "@/lib/auth"

export async function GET() {
  const services = getServices()
  return NextResponse.json({ services })
}

export async function POST(request: Request) {
  const auth = await getAuthFromCookie()
  if (!auth || auth.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const data = await request.json()
    const service = createService({
      name: data.name,
      description: data.description,
      price: data.price,
      category: data.category || "General",
      icon: data.icon || "Wrench",
      available: data.available !== false,
    })
    return NextResponse.json({ service })
  } catch {
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 })
  }
}
