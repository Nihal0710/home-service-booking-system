"use client"

import { useEffect, useState, use } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { toast } from "sonner"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import {
  Zap, Droplets, Sparkles, Wind, Hammer, Paintbrush, Bug, Wrench,
  CalendarDays, Clock, MapPin, Phone, ArrowLeft, CheckCircle2,
  type LucideIcon,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  Zap, Droplets, Sparkles, Wind, Hammer, Paintbrush, Bug, Wrench,
}

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
  "05:00 PM", "06:00 PM",
]

interface Service {
  id: string
  name: string
  description: string
  price: number
  category: string
  icon: string
}

export default function BookServicePage({ params }: { params: Promise<{ serviceId: string }> }) {
  const { serviceId } = use(params)
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [service, setService] = useState<Service | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [booked, setBooked] = useState(false)

  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [address, setAddress] = useState("")
  const [phone, setPhone] = useState("")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    fetch(`/api/services/${serviceId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.service) setService(data.service)
      })
      .finally(() => setLoading(false))
  }, [serviceId])

  useEffect(() => {
    if (!authLoading && !user) {
      toast.error("Please login to book a service")
      router.push("/login")
    }
  }, [user, authLoading, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!date || !time || !address || !phone) {
      toast.error("Please fill in all required fields")
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service?.id,
          date,
          time,
          address,
          phone,
          notes,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || "Booking failed")
      } else {
        setBooked(true)
        toast.success("Booking confirmed!")
      }
    } catch {
      toast.error("Something went wrong")
    } finally {
      setSubmitting(false)
    }
  }

  // Set minimum date to today
  const today = new Date().toISOString().split("T")[0]

  if (loading || authLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex flex-1 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </main>
        <SiteFooter />
      </div>
    )
  }

  if (!service) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex flex-1 items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground">Service Not Found</h1>
            <p className="mt-2 text-muted-foreground">The service you are looking for does not exist.</p>
            <Link
              href="/services"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Services
            </Link>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  if (booked) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-md text-center">
            <div className="rounded-xl border border-border bg-card p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="mt-4 text-2xl font-bold text-foreground">Booking Confirmed!</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Your {service.name} service has been booked for {date} at {time}. Our professional will arrive at your address on time.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/profile"
                  className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  View My Bookings
                </Link>
                <Link
                  href="/services"
                  className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  Book Another Service
                </Link>
              </div>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  const Icon = iconMap[service.icon] || Wrench

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Link
            href="/services"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Link>

          {/* Service Info */}
          <div className="mb-8 flex items-start gap-4 rounded-xl border border-border bg-card p-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{service.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
              <p className="mt-2 text-xl font-bold text-primary">
                {"Rs."} {service.price} <span className="text-sm font-normal text-muted-foreground">onwards</span>
              </p>
            </div>
          </div>

          {/* Booking Form */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground">Book This Service</h2>
            <p className="mt-1 text-sm text-muted-foreground">Fill in the details below to confirm your booking</p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
              {/* Date */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="date" className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  Preferred Date <span className="text-destructive">*</span>
                </label>
                <input
                  id="date"
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                />
              </div>

              {/* Time Slot */}
              <div className="flex flex-col gap-1.5">
                <label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <Clock className="h-4 w-4 text-primary" />
                  Time Slot <span className="text-destructive">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                        time === slot
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-foreground hover:border-primary/50"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Address */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="address" className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  Service Address <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your complete address with landmark"
                  rows={3}
                  className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                  <Phone className="h-4 w-4 text-primary" />
                  Contact Number <span className="text-destructive">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                />
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="notes" className="text-sm font-medium text-foreground">
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific instructions or details..."
                  rows={2}
                  className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
              >
                {submitting ? "Confirming..." : "Confirm Booking"}
              </button>
            </form>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
