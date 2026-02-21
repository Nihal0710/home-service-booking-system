export interface User {
  id: string
  name: string
  email: string
  password: string
  phone: string
  role: "user" | "admin"
  createdAt: string
}

export interface Service {
  id: string
  name: string
  description: string
  price: number
  category: string
  icon: string
  available: boolean
  createdAt: string
}

export interface Booking {
  id: string
  userId: string
  userName: string
  userEmail: string
  serviceId: string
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

export interface AuthPayload {
  id: string
  name: string
  email: string
  role: "user" | "admin"
}
