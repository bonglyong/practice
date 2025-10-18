import { HeroSection } from "@/components/hero-section"
import { ContinentFilter } from "@/components/continent-filter"
import { CityGrid } from "@/components/city-grid"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <ContinentFilter />
          <CityGrid />
        </div>
      </section>
      <Footer />
    </main>
  )
}
