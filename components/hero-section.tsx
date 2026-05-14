import { Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/90 via-primary to-accent/80 text-primary-foreground">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 text-8xl opacity-20 animate-pulse">🪔</div>
        <div className="absolute top-20 right-20 text-7xl opacity-20 animate-pulse delay-150">🎨</div>
        <div className="absolute bottom-10 left-1/4 text-6xl opacity-20 animate-pulse delay-300">🔱</div>
        <div className="absolute bottom-20 right-1/4 text-7xl opacity-20 animate-pulse delay-500">🐘</div>
        <div className="absolute top-1/2 right-10 text-6xl opacity-20 animate-pulse delay-700">🦚</div>
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="h-6 w-6" />
            <span className="text-sm font-medium uppercase tracking-wider opacity-90">
              Celebrating Indian Culture
            </span>
            <Sparkles className="h-6 w-6" />
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
            Hindu Festivals
          </h1>
          
          <p className="text-xl md:text-2xl mt-4 opacity-90 font-medium">
            हिंदू त्योहार
          </p>
          
          <p className="text-lg md:text-xl mt-8 max-w-2xl mx-auto leading-relaxed opacity-90 text-pretty">
            Discover the vibrant tapestry of Hindu festivals that celebrate life, spirituality, 
            and the eternal triumph of good over evil. Each festival brings unique traditions, 
            colors, and joy to millions around the world.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <div className="bg-primary-foreground/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <span className="text-3xl font-bold">9+</span>
              <p className="text-sm opacity-90">Major Festivals</p>
            </div>
            <div className="bg-primary-foreground/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <span className="text-3xl font-bold">12</span>
              <p className="text-sm opacity-90">Months of Celebration</p>
            </div>
            <div className="bg-primary-foreground/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <span className="text-3xl font-bold">1B+</span>
              <p className="text-sm opacity-90">People Celebrate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto fill-background">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
        </svg>
      </div>
    </section>
  )
}
