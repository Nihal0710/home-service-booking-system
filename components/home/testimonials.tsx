import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "Priya Sharma",
    role: "Homeowner, Pune",
    text: "The electrician arrived on time and fixed all our wiring issues in under two hours. Very professional service!",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Apartment Owner, Mumbai",
    text: "Used HomeEase for deep cleaning before Diwali. The team was thorough and our home looked brand new. Highly recommend!",
    rating: 5,
  },
  {
    name: "Anita Desai",
    role: "Villa Owner, Bangalore",
    text: "Booked an AC service and a plumber on the same day. Both professionals were skilled and transparent about pricing. Will use again.",
    rating: 4,
  },
]

export function Testimonials() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Trusted by thousands of happy homeowners
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <Quote className="h-8 w-8 text-primary/30" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {review.text}
              </p>
              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < review.rating ? "fill-primary text-primary" : "text-border"}`}
                  />
                ))}
              </div>
              <div className="mt-3 border-t border-border pt-3">
                <p className="text-sm font-semibold text-foreground">{review.name}</p>
                <p className="text-xs text-muted-foreground">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
