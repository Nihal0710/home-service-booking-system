"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import {
  Zap, Droplets, Sparkles, Wind, Hammer, Paintbrush, Bug, Wrench,
  type LucideIcon,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  Zap, Droplets, Sparkles, Wind, Hammer, Paintbrush, Bug, Wrench,
}

interface Service {
  id: string
  name: string
  description: string
  price: number
  category: string
  icon: string
  available: boolean
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => setServices(data.services || []))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              All Services
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Choose from our wide range of professional home services
            </p>
          </div>

          {loading ? (
            <div className="mt-12 flex items-center justify-center py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          ) : (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = iconMap[service.icon] || Wrench
                return (
                  <div
                    key={service.id}
                    className="flex flex-col rounded-xl border border-border bg-card p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-lg font-semibold text-foreground">{service.name}</h2>
                        <span className="text-sm text-muted-foreground">{service.category}</span>
                      </div>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                      <div>
                        <span className="text-2xl font-bold text-primary">
                          {"Rs."} {service.price}
                        </span>
                        <span className="ml-1 text-xs text-muted-foreground">onwards</span>
                      </div>
                      <Link
                        href={`/book/${service.id}`}
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
