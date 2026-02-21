import { NextResponse } from "next/server"
import { getBookings, getBookingsByUserId, createBooking, getServiceById } from "@/lib/db"
import { getAuthFromCookie } from "@/lib/auth"

export async function GET() {
  const auth = await getAuthFromCookie()
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  if (auth.role === "admin") {
    return NextResponse.json({ bookings: getBookings() })
  }

  return NextResponse.json({ bookings: getBookingsByUserId(auth.id) })
}

export async function POST(request: Request) {
  const auth = await getAuthFromCookie()
  if (!auth) {
    return NextResponse.json({ error: "Please login to book a service" }, { status: 401 })
  }

  try {
    const data = await request.json()
    const service = getServiceById(data.serviceId)
    if (!service) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 })
    }

    const booking = createBooking({
      userId: auth.id,
      userName: auth.name,
      userEmail: auth.email,
      serviceId: service.id,
      serviceName: service.name,
      servicePrice: service.price,
      date: data.date,
      time: data.time,
      address: data.address,
      phone: data.phone,
      notes: data.notes || "",
    })

    return NextResponse.json({ booking })
  } catch {
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
  }
}
