import { cookies } from "next/headers"
import type { AuthPayload } from "./types"

const AUTH_COOKIE = "vs_auth_token"

// Encode payload to base64 (demo JWT replacement)
function encodeToken(payload: AuthPayload): string {
  return Buffer.from(JSON.stringify(payload)).toString("base64")
}

// Decode base64 token back to payload
function decodeToken(token: string): AuthPayload | null {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8")
    return JSON.parse(decoded) as AuthPayload
  } catch {
    return null
  }
}

export async function setAuthCookie(payload: AuthPayload) {
  const token = encodeToken(payload)
  const cookieStore = await cookies()
  cookieStore.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
}

export async function clearAuthCookie() {
  const cookieStore = await cookies()
  cookieStore.delete(AUTH_COOKIE)
}

export async function getAuthFromCookie(): Promise<AuthPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(AUTH_COOKIE)?.value
  if (!token) return null
  return decodeToken(token)
}
