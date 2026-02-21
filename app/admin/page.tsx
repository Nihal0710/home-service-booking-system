"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { SiteHeader } from "@/components/site-header"
import { toast } from "sonner"
import {
  CalendarDays, Clock, CheckCircle2, XCircle, IndianRupee,
  Package, ArrowRight, LayoutDashboard,
} from "lucide-react"

interface Stats {
  total: number
  pending: number
  confirmed: number
  completed: number
  cancelled: number
  revenue: number
}

interface Booking {
  id: string
  userName: string
  userEmail: string
  serviceName: string
  servicePrice: number
  date: string
  time: string
  address: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  createdAt: string
}

const statusStyles: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
}

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<Stats | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/")
      return
    }
    if (user?.role === "admin") {
      Promise.all([
        fetch("/api/admin/stats").then((r) => r.json()),
        fetch("/api/bookings").then((r) => r.json()),
      ]).then(([statsData, bookingsData]) => {
        setStats(statsData.stats)
        setBookings(bookingsData.bookings || [])
        setLoading(false)
      })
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
      // Refresh stats
      const statsRes = await fetch("/api/admin/stats")
      const statsData = await statsRes.json()
      setStats(statsData.stats)
    }
  }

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

  const recentBookings = [...bookings]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="h-7 w-7 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Manage bookings and services</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link
                href="/admin/bookings"
                className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-accent"
              >
                All Bookings <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/admin/services"
                className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Manage Services <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          {stats && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Total Bookings</span>
                </div>
                <p className="mt-2 text-3xl font-bold text-foreground">{stats.total}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <span className="text-sm text-muted-foreground">Pending</span>
                </div>
                <p className="mt-2 text-3xl font-bold text-foreground">{stats.pending}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <CalendarDays className="h-5 w-5 text-blue-600" />
                  <span className="text-sm text-muted-foreground">Confirmed</span>
                </div>
                <p className="mt-2 text-3xl font-bold text-foreground">{stats.confirmed}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-muted-foreground">Completed</span>
                </div>
                <p className="mt-2 text-3xl font-bold text-foreground">{stats.completed}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <IndianRupee className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Revenue</span>
                </div>
                <p className="mt-2 text-3xl font-bold text-foreground">
                  {"Rs."} {stats.revenue.toLocaleString()}
                </p>
              </div>
            </div>
          )}

          {/* Recent Bookings */}
          <div className="mt-8">
            <h2 className="text-lg font-bold text-foreground">Recent Bookings</h2>
            {recentBookings.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-border bg-card p-12 text-center">
                <p className="text-muted-foreground">No bookings yet. They will appear here once customers start booking.</p>
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-3 py-3 text-left font-medium text-muted-foreground">Customer</th>
                      <th className="px-3 py-3 text-left font-medium text-muted-foreground">Service</th>
                      <th className="px-3 py-3 text-left font-medium text-muted-foreground">Date</th>
                      <th className="px-3 py-3 text-left font-medium text-muted-foreground">Amount</th>
                      <th className="px-3 py-3 text-left font-medium text-muted-foreground">Status</th>
                      <th className="px-3 py-3 text-left font-medium text-muted-foreground">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-border">
                        <td className="px-3 py-3">
                          <p className="font-medium text-foreground">{booking.userName}</p>
                          <p className="text-xs text-muted-foreground">{booking.userEmail}</p>
                        </td>
                        <td className="px-3 py-3 text-foreground">{booking.serviceName}</td>
                        <td className="px-3 py-3 text-muted-foreground">
                          {booking.date} {booking.time}
                        </td>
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
        </div>
      </main>
    </div>
  )
}
