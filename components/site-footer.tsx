import Link from "next/link"
import { Home, Phone, Mail, MapPin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2">
              <Home className="h-5 w-5 text-primary" />
              <span className="text-lg font-bold text-foreground">
                Home<span className="text-primary">Ease</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Your trusted partner for home services. Quality work, transparent pricing, and reliable professionals at your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-primary">Home</Link>
              <Link href="/services" className="text-sm text-muted-foreground transition-colors hover:text-primary">Services</Link>
              <Link href="/#about" className="text-sm text-muted-foreground transition-colors hover:text-primary">About Us</Link>
              <Link href="/#contact" className="text-sm text-muted-foreground transition-colors hover:text-primary">Contact</Link>
            </nav>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-foreground">Our Services</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/services" className="text-sm text-muted-foreground transition-colors hover:text-primary">Electrician</Link>
              <Link href="/services" className="text-sm text-muted-foreground transition-colors hover:text-primary">Plumber</Link>
              <Link href="/services" className="text-sm text-muted-foreground transition-colors hover:text-primary">Home Cleaning</Link>
              <Link href="/services" className="text-sm text-muted-foreground transition-colors hover:text-primary">AC Repair</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-foreground">Contact Us</h3>
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>support@homeease.com</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>123 Service Lane, Pune, Maharashtra 411001</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            {'2026 HomeEase. All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  )
}
