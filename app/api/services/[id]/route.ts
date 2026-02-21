import { NextResponse } from "next/server"
import { getServiceById, updateService, deleteService } from "@/lib/db"
import { getAuthFromCookie } from "@/lib/auth"

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const service = getServiceById(id)
  if (!service) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 })
  }
  return NextResponse.json({ service })
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthFromCookie()
  if (!auth || auth.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  try {
    const data = await request.json()
    const updated = updateService(id, data)
    if (!updated) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 })
    }
    return NextResponse.json({ service: updated })
  } catch {
    return NextResponse.json({ error: "Failed to update service" }, { status: 500 })
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthFromCookie()
  if (!auth || auth.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const deleted = deleteService(id)
  if (!deleted) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 })
  }
  return NextResponse.json({ success: true })
}
