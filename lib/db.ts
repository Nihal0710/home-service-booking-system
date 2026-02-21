import type { User, Service, Booking } from "./types"

// Simple hash function for demo purposes
function simpleHash(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash |= 0
  }
  return "hashed_" + Math.abs(hash).toString(36)
}

// In-memory database
const db: {
  users: User[]
  services: Service[]
  bookings: Booking[]
} = {
  users: [
    {
      id: "admin-001",
      name: "Admin",
      email: "admin@homeease.com",
      password: simpleHash("admin123"),
      phone: "9876543210",
      role: "admin",
      createdAt: new Date().toISOString(),
    },
  ],
  services: [
    {
      id: "svc-001",
      name: "Electrician",
      description:
        "Expert electrical repairs, wiring, switch/socket installation, and safety inspections for your home.",
      price: 299,
      category: "Electrical",
      icon: "Zap",
      available: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "svc-002",
      name: "Plumber",
      description:
        "Professional plumbing services including pipe repairs, leak fixing, tap installation, and drain cleaning.",
      price: 249,
      category: "Plumbing",
      icon: "Droplets",
      available: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "svc-003",
      name: "Home Cleaning",
      description:
        "Thorough deep cleaning service for your entire home including kitchen, bathrooms, and living areas.",
      price: 499,
      category: "Cleaning",
      icon: "Sparkles",
      available: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "svc-004",
      name: "AC Repair & Service",
      description:
        "Complete AC maintenance, gas refilling, cleaning, and repair services for all brands.",
      price: 399,
      category: "Appliances",
      icon: "Wind",
      available: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "svc-005",
      name: "Carpenter",
      description:
        "Skilled carpentry work including furniture repair, door fixing, shelf installation, and custom woodwork.",
      price: 349,
      category: "Carpentry",
      icon: "Hammer",
      available: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "svc-006",
      name: "Painter",
      description:
        "Professional interior and exterior painting services with premium quality paints and finishes.",
      price: 599,
      category: "Painting",
      icon: "Paintbrush",
      available: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "svc-007",
      name: "Pest Control",
      description:
        "Safe and effective pest control treatments for cockroaches, termites, mosquitoes, and rodents.",
      price: 699,
      category: "Pest Control",
      icon: "Bug",
      available: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: "svc-008",
      name: "Appliance Repair",
      description:
        "Expert repair services for washing machines, refrigerators, microwaves, and other home appliances.",
      price: 349,
      category: "Appliances",
      icon: "Wrench",
      available: true,
      createdAt: new Date().toISOString(),
    },
  ],
  bookings: [],
}

// Helper to generate IDs
let idCounter = 100
function generateId(prefix: string): string {
  idCounter++
  return `${prefix}-${idCounter}-${Date.now().toString(36)}`
}

// ---- Users ----
export function getUsers(): User[] {
  return db.users
}

export function getUserById(id: string): User | undefined {
  return db.users.find((u) => u.id === id)
}

export function getUserByEmail(email: string): User | undefined {
  return db.users.find((u) => u.email === email)
}

export function createUser(data: Omit<User, "id" | "createdAt" | "password"> & { password: string }): User {
  const user: User = {
    ...data,
    id: generateId("user"),
    password: simpleHash(data.password),
    createdAt: new Date().toISOString(),
  }
  db.users.push(user)
  return user
}

export function verifyPassword(plaintext: string, hashed: string): boolean {
  return simpleHash(plaintext) === hashed
}

// ---- Services ----
export function getServices(): Service[] {
  return db.services
}

export function getServiceById(id: string): Service | undefined {
  return db.services.find((s) => s.id === id)
}

export function createService(data: Omit<Service, "id" | "createdAt">): Service {
  const service: Service = {
    ...data,
    id: generateId("svc"),
    createdAt: new Date().toISOString(),
  }
  db.services.push(service)
  return service
}

export function updateService(id: string, data: Partial<Service>): Service | null {
  const index = db.services.findIndex((s) => s.id === id)
  if (index === -1) return null
  db.services[index] = { ...db.services[index], ...data, id }
  return db.services[index]
}

export function deleteService(id: string): boolean {
  const index = db.services.findIndex((s) => s.id === id)
  if (index === -1) return false
  db.services.splice(index, 1)
  return true
}

// ---- Bookings ----
export function getBookings(): Booking[] {
  return db.bookings
}

export function getBookingsByUserId(userId: string): Booking[] {
  return db.bookings.filter((b) => b.userId === userId)
}

export function getBookingById(id: string): Booking | undefined {
  return db.bookings.find((b) => b.id === id)
}

export function createBooking(data: Omit<Booking, "id" | "createdAt" | "status">): Booking {
  const booking: Booking = {
    ...data,
    id: generateId("bk"),
    status: "pending",
    createdAt: new Date().toISOString(),
  }
  db.bookings.push(booking)
  return booking
}

export function updateBookingStatus(id: string, status: Booking["status"]): Booking | null {
  const index = db.bookings.findIndex((b) => b.id === id)
  if (index === -1) return null
  db.bookings[index] = { ...db.bookings[index], status }
  return db.bookings[index]
}

// ---- Stats ----
export function getStats() {
  const total = db.bookings.length
  const pending = db.bookings.filter((b) => b.status === "pending").length
  const confirmed = db.bookings.filter((b) => b.status === "confirmed").length
  const completed = db.bookings.filter((b) => b.status === "completed").length
  const cancelled = db.bookings.filter((b) => b.status === "cancelled").length
  const revenue = db.bookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + b.servicePrice, 0)

  return { total, pending, confirmed, completed, cancelled, revenue }
}
