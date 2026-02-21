import { NextResponse } from "next/server"
import { getUserByEmail, createUser } from "@/lib/db"
import { setAuthCookie } from "@/lib/auth"

export async function POST(request: Request) {
  try {
    const { name, email, password, phone } = await request.json()

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email and password are required" }, { status: 400 })
    }

    const existing = getUserByEmail(email)
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }

    const user = createUser({ name, email, password, phone: phone || "", role: "user" })

    await setAuthCookie({ id: user.id, name: user.name, email: user.email, role: user.role })

    return NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    })
  } catch {
    return NextResponse.json({ error: "Registration failed" }, { status: 500 })
  }
}
