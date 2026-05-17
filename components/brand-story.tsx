import Image from "next/image"
import Link from "next/link"

export function BrandStory() {
  return (
    <section id="story" className="relative overflow-hidden bg-card py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden lg:aspect-[3/4]">
            <Image
              src="/images/lookbook-1.jpg"
              alt="REVOLT brand story"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 border border-border/50" />
          </div>

          {/* Content */}
          <div className="lg:py-12">
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-muted-foreground sm:text-sm">
              Our Story
            </p>
            <h2 className="font-serif text-3xl font-light leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              <span className="block">Forged in the</span>
              <span className="block">Spirit of Rebellion</span>
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                REVOLT was born in the underground music scene of 2019, where raw energy 
                and authentic expression collide. We create for the dreamers, the misfits, 
                and those who dare to challenge the ordinary.
              </p>
              <p>
                Every piece is crafted with obsessive attention to detail, using premium 
                materials that honor the spirit of rock culture while delivering the quality 
                expected from modern luxury fashion.
              </p>
              <p>
                This is more than clothing. This is a statement.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-8">
              <div>
                <p className="font-serif text-3xl font-light text-foreground sm:text-4xl">5+</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Years of Craft
                </p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="font-serif text-3xl font-light text-foreground sm:text-4xl">50K+</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Community
                </p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="font-serif text-3xl font-light text-foreground sm:text-4xl">30+</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Countries
                </p>
              </div>
            </div>
            <Link
              href="#"
              className="mt-10 inline-flex items-center gap-2 border-b border-muted-foreground pb-1 text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
