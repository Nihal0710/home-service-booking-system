import { Users, Award, HeartHandshake, BadgeCheck } from "lucide-react"

const stats = [
  { icon: Users, label: "Happy Customers", value: "10,000+" },
  { icon: BadgeCheck, label: "Verified Experts", value: "500+" },
  { icon: Award, label: "Services Completed", value: "25,000+" },
  { icon: HeartHandshake, label: "Satisfaction Rate", value: "98%" },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-accent/50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              About HomeEase
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              HomeEase is a trusted home service platform connecting homeowners with verified, skilled professionals. We believe everyone deserves a well-maintained home without the hassle of finding reliable service providers.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Our rigorous vetting process ensures only the best professionals join our network. With transparent pricing, on-time arrivals, and quality workmanship guaranteed, we have earned the trust of thousands of families across India.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center rounded-xl border border-border bg-card p-5 text-center"
              >
                <stat.icon className="h-8 w-8 text-primary" />
                <span className="mt-3 text-2xl font-bold text-foreground">{stat.value}</span>
                <span className="mt-1 text-xs text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
