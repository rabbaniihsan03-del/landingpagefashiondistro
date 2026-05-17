import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturedCollection } from "@/components/featured-collection"
import { BrandStory } from "@/components/brand-story"
import { NewArrivals } from "@/components/new-arrivals"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedCollection />
      <BrandStory />
      <NewArrivals />
      <Testimonials />
      <Footer />
    </main>
  )
}
