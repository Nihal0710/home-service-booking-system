"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { SiteHeader } from "@/components/site-header"
import { toast } from "sonner"
import { ArrowLeft, Filter } from "lucide-react"

interface Booking {
  id: string
  userName: string
  userEmail: string
  serviceName: string
  servicePrice: number
  date: string
  time: string
  address: string
  phone: string
  notes: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  createdAt: string
}

const statusStyles: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
}

export default function AdminBookingsPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/")
      return
    }
    if (user?.role === "admin") {
      fetch("/api/bookings")
        .then((r) => r.json())
        .then((data) => setBookings(data.bookings || []))
        .finally(() => setLoading(false))
    }
  }, [user, authLoading, router])

  const updateStatus = async (bookingId: string, status: string) => {
    const res = await fetch(`/api/bookings/${bookingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      toast.success(`Booking ${status}`)
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: status as Booking["status"] } : b))
      )
    }
  }

  const filteredBookings = bookings
    .filter((b) => filter === "all" || b.status === filter)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  if (authLoading || loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex flex-1 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href="/admin"
            className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-2xl font-bold text-foreground">All Bookings</h1>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-border bg-card p-12 text-center">
              <p className="text-muted-foreground">
                {filter === "all"
                  ? "No bookings found."
                  : `No ${filter} bookings found.`}
              </p>
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-3 py-3 text-left font-medium text-muted-foreground">Customer</th>
                    <th className="px-3 py-3 text-left font-medium text-muted-foreground">Service</th>
                    <th className="px-3 py-3 text-left font-medium text-muted-foreground">Date / Time</th>
                    <th className="px-3 py-3 text-left font-medium text-muted-foreground">Address</th>
                    <th className="px-3 py-3 text-left font-medium text-muted-foreground">Phone</th>
                    <th className="px-3 py-3 text-left font-medium text-muted-foreground">Amount</th>
                    <th className="px-3 py-3 text-left font-medium text-muted-foreground">Status</th>
                    <th className="px-3 py-3 text-left font-medium text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-border">
                      <td className="px-3 py-3">
                        <p className="font-medium text-foreground">{booking.userName}</p>
                        <p className="text-xs text-muted-foreground">{booking.userEmail}</p>
                      </td>
                      <td className="px-3 py-3 text-foreground">{booking.serviceName}</td>
                      <td className="px-3 py-3 text-muted-foreground">
                        <p>{booking.date}</p>
                        <p className="text-xs">{booking.time}</p>
                      </td>
                      <td className="max-w-[160px] px-3 py-3 text-xs text-muted-foreground">
                        {booking.address}
                      </td>
                      <td className="px-3 py-3 text-muted-foreground">{booking.phone}</td>
                      <td className="px-3 py-3 font-medium text-foreground">
                        {"Rs."} {booking.servicePrice}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[booking.status]}`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <select
                          value={booking.status}
                          onChange={(e) => updateStatus(booking.id, e.target.value)}
                          className="rounded border border-input bg-background px-2 py-1 text-xs text-foreground"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
