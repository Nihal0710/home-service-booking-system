"use client"

import Link from "next/link"
import {
  Zap,
  Droplets,
  Sparkles,
  Wind,
  Hammer,
  Paintbrush,
  Bug,
  Wrench,
  type LucideIcon,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Droplets,
  Sparkles,
  Wind,
  Hammer,
  Paintbrush,
  Bug,
  Wrench,
}

const services = [
  { id: "svc-001", name: "Electrician", icon: "Zap", price: 299, description: "Expert electrical repairs and installations" },
  { id: "svc-002", name: "Plumber", icon: "Droplets", price: 249, description: "Professional plumbing and leak repair" },
  { id: "svc-003", name: "Home Cleaning", icon: "Sparkles", price: 499, description: "Deep cleaning for your entire home" },
  { id: "svc-004", name: "AC Repair", icon: "Wind", price: 399, description: "AC maintenance, cleaning & gas refill" },
  { id: "svc-005", name: "Carpenter", icon: "Hammer", price: 349, description: "Furniture repair and woodwork" },
  { id: "svc-006", name: "Painter", icon: "Paintbrush", price: 599, description: "Interior and exterior painting" },
  { id: "svc-007", name: "Pest Control", icon: "Bug", price: 699, description: "Safe pest elimination treatments" },
  { id: "svc-008", name: "Appliance Repair", icon: "Wrench", price: 349, description: "Washing machine, fridge & more" },
]

export function ServicesPreview() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Professional solutions for every corner of your home
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Wrench
            return (
              <Link
                key={service.id}
                href={`/book/${service.id}`}
                className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{service.name}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    {"Rs."} {service.price}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
                    Book Now &rarr;
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View All Services &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}
