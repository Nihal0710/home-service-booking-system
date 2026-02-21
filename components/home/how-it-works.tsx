import { Search, CalendarDays, CheckCircle2 } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Choose a Service",
    description: "Browse our wide range of home services and pick the one that fits your needs.",
  },
  {
    icon: CalendarDays,
    title: "Schedule a Visit",
    description: "Pick a convenient date and time slot. Enter your address and we handle the rest.",
  },
  {
    icon: CheckCircle2,
    title: "Sit Back & Relax",
    description: "Our verified professional arrives on time and delivers quality work guaranteed.",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-accent/50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Book a service in three simple steps
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="flex flex-col items-center text-center">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <step.icon className="h-7 w-7" />
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background">
                  {index + 1}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
