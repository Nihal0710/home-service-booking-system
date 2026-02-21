import { NextResponse } from "next/server"
import { getBookingById, updateBookingStatus } from "@/lib/db"
import { getAuthFromCookie } from "@/lib/auth"

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthFromCookie()
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const booking = getBookingById(id)
  if (!booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 })
  }

  if (auth.role !== "admin" && booking.userId !== auth.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  return NextResponse.json({ booking })
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await getAuthFromCookie()
  if (!auth || auth.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  try {
    const { status } = await request.json()
    const updated = updateBookingStatus(id, status)
    if (!updated) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 })
    }
    return NextResponse.json({ booking: updated })
  } catch {
    return NextResponse.json({ error: "Failed to update booking" }, { status: 500 })
  }
}
