import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const arrivals = [
  {
    id: 1,
    title: "The Rebel Collection",
    description: "Bold statements for the fearless",
    image: "/images/lookbook-1.jpg",
    link: "#",
  },
  {
    id: 2,
    title: "Night Sessions",
    description: "After dark essentials",
    image: "/images/lookbook-2.jpg",
    link: "#",
  },
]

export function NewArrivals() {
  return (
    <section id="arrivals" className="relative bg-background py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-2 text-xs uppercase tracking-[0.4em] text-muted-foreground sm:text-sm">
            Just Dropped
          </p>
          <h2 className="font-serif text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            New Arrivals
          </h2>
        </div>

        {/* Lookbook Grid */}
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {arrivals.map((item) => (
            <Link
              key={item.id}
              href={item.link}
              className="group relative aspect-[4/5] overflow-hidden sm:aspect-[3/4] lg:aspect-[4/5]"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              
              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <h3 className="font-serif text-2xl font-light text-foreground sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-foreground">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>

              {/* Border */}
              <div className="absolute inset-0 border border-border/30 transition-colors group-hover:border-border/60" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
