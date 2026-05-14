import { HeroSection } from "@/components/hero-section"
import { FestivalsGrid } from "@/components/festivals-grid"
import { Footer } from "@/components/footer"
import { Chatbot } from "@/components/chatbot"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FestivalsGrid />
      <Footer />
      <Chatbot />
    </main>
  )
}
