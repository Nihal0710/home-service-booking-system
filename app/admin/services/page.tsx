"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { SiteHeader } from "@/components/site-header"
import { toast } from "sonner"
import {
  Zap, Droplets, Sparkles, Wind, Hammer, Paintbrush, Bug, Wrench,
  Plus, Pencil, Trash2, ArrowLeft, X,
  type LucideIcon,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  Zap, Droplets, Sparkles, Wind, Hammer, Paintbrush, Bug, Wrench,
}

const iconOptions = ["Zap", "Droplets", "Sparkles", "Wind", "Hammer", "Paintbrush", "Bug", "Wrench"]

interface Service {
  id: string
  name: string
  description: string
  price: number
  category: string
  icon: string
  available: boolean
}

export default function AdminServicesPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Service | null>(null)

  // Form state
  const [formName, setFormName] = useState("")
  const [formDescription, setFormDescription] = useState("")
  const [formPrice, setFormPrice] = useState("")
  const [formCategory, setFormCategory] = useState("")
  const [formIcon, setFormIcon] = useState("Wrench")

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/")
      return
    }
    if (user?.role === "admin") {
      fetchServices()
    }
  }, [user, authLoading, router])

  const fetchServices = () => {
    fetch("/api/services")
      .then((r) => r.json())
      .then((data) => setServices(data.services || []))
      .finally(() => setLoading(false))
  }

  const resetForm = () => {
    setFormName("")
    setFormDescription("")
    setFormPrice("")
    setFormCategory("")
    setFormIcon("Wrench")
    setEditing(null)
    setShowForm(false)
  }

  const openEdit = (service: Service) => {
    setFormName(service.name)
    setFormDescription(service.description)
    setFormPrice(service.price.toString())
    setFormCategory(service.category)
    setFormIcon(service.icon)
    setEditing(service)
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formName || !formDescription || !formPrice) {
      toast.error("Please fill in all required fields")
      return
    }

    const body = {
      name: formName,
      description: formDescription,
      price: Number(formPrice),
      category: formCategory || "General",
      icon: formIcon,
      available: true,
    }

    if (editing) {
      const res = await fetch(`/api/services/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      if (res.ok) {
        toast.success("Service updated")
        fetchServices()
        resetForm()
      }
    } else {
      const res = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      if (res.ok) {
        toast.success("Service created")
        fetchServices()
        resetForm()
      }
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return
    const res = await fetch(`/api/services/${id}`, { method: "DELETE" })
    if (res.ok) {
      toast.success("Service deleted")
      fetchServices()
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

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <Link
            href="/admin"
            className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Manage Services</h1>
            <button
              onClick={() => {
                resetForm()
                setShowForm(true)
              }}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="h-4 w-4" />
              Add Service
            </button>
          </div>

          {/* Add/Edit Form */}
          {showForm && (
            <div className="mt-6 rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">
                  {editing ? "Edit Service" : "Add New Service"}
                </h2>
                <button onClick={resetForm} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Service Name *</label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Electrician"
                    className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Category</label>
                  <input
                    type="text"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    placeholder="e.g. Electrical"
                    className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Price (Rs.) *</label>
                  <input
                    type="number"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder="299"
                    className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    required
                    min={1}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-foreground">Icon</label>
                  <div className="flex flex-wrap gap-2">
                    {iconOptions.map((icon) => {
                      const Icon = iconMap[icon] || Wrench
                      return (
                        <button
                          key={icon}
                          type="button"
                          onClick={() => setFormIcon(icon)}
                          className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                            formIcon === icon
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border text-muted-foreground hover:border-primary/50"
                          }`}
                          aria-label={`Select ${icon} icon`}
                        >
                          <Icon className="h-5 w-5" />
                        </button>
                      )
                    })}
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-sm font-medium text-foreground">Description *</label>
                  <textarea
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Describe the service..."
                    rows={3}
                    className="rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    {editing ? "Update Service" : "Create Service"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Services List */}
          <div className="mt-6 flex flex-col gap-4">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Wrench
              return (
                <div
                  key={service.id}
                  className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{service.name}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{service.category}</p>
                  </div>
                  <div className="text-lg font-bold text-primary">
                    {"Rs."} {service.price}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEdit(service)}
                      className="flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(service.id)}
                      className="flex items-center gap-1 rounded-lg border border-destructive/30 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
