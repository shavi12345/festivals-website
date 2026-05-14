export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">Hindu Festivals</h3>
          <p className="text-sm opacity-90 mb-6">
            Celebrating the rich cultural heritage of India
          </p>
          
          <div className="flex justify-center gap-4 text-3xl mb-8">
            <span>🪔</span>
            <span>🎨</span>
            <span>🔱</span>
            <span>🐘</span>
            <span>🦚</span>
            <span>🕉️</span>
          </div>

          <div className="border-t border-primary-foreground/20 pt-6">
            <p className="text-sm opacity-75">
              &quot;Unity in Diversity&quot; - अनेकता में एकता
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
