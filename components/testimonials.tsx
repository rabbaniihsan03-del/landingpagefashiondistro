import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Marcus R.",
    location: "Los Angeles, CA",
    rating: 5,
    text: "The quality is insane. The leather jacket I got feels like it was made specifically for me. This is what premium streetwear should be.",
    product: "Leather Biker Jacket",
  },
  {
    id: 2,
    name: "Elena K.",
    location: "Berlin, Germany",
    rating: 5,
    text: "Finally a brand that gets it. The attention to detail, the fit, the vibe — everything is on point. My entire wardrobe is slowly becoming REVOLT.",
    product: "Distressed Hoodie",
  },
  {
    id: 3,
    name: "James T.",
    location: "London, UK",
    rating: 5,
    text: "Been wearing these to every show for the past year. The fabric holds up, the design stands out. Worth every penny.",
    product: "Vintage Band Tee",
  },
]

export function Testimonials() {
  return (
    <section className="relative bg-card py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-2 text-xs uppercase tracking-[0.4em] text-muted-foreground sm:text-sm">
            Community
          </p>
          <h2 className="font-serif text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What They Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative border border-border bg-background p-6 transition-colors hover:border-muted-foreground/50 sm:p-8"
            >
              {/* Rating */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="mt-auto">
                <p className="text-sm font-medium text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.location}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-accent">
                  Purchased: {testimonial.product}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
