import { Phone, Mail, MapPin, Clock } from "lucide-react"

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: Mail, label: "Email", value: "support@homeease.com" },
  { icon: MapPin, label: "Address", value: "123 Service Lane, Pune, Maharashtra 411001" },
  { icon: Clock, label: "Working Hours", value: "Mon - Sat, 8:00 AM - 8:00 PM" },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Have questions? We would love to hear from you.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          {contactInfo.map((info) => (
            <div
              key={info.label}
              className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <info.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{info.label}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{info.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
