import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden grain">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-model.jpg"
          alt="Model wearing REVOLT collection"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-4 pb-16 pt-32 sm:px-6 sm:pb-24 lg:px-8 lg:pb-32">
        <div className="max-w-xl">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-muted-foreground sm:text-sm">
            Fall / Winter 2026
          </p>
          <h1 className="font-serif text-4xl font-light leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block">Born From</span>
            <span className="block text-balance">The Underground</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Premium rock-inspired apparel crafted for those who refuse to conform. 
            Where rebellion meets refined design.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="#collection"
              className="group inline-flex items-center justify-center gap-2 border border-foreground bg-foreground px-6 py-3 text-sm uppercase tracking-widest text-primary-foreground transition-all hover:bg-transparent hover:text-foreground sm:px-8"
            >
              Shop Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#story"
              className="inline-flex items-center justify-center gap-2 border border-border px-6 py-3 text-sm uppercase tracking-widest text-foreground transition-all hover:border-foreground hover:bg-foreground hover:text-primary-foreground sm:px-8"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="h-12 w-px bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  )
}
