"use client"

import { useState } from "react"
import { FestivalCard } from "./festival-card"
import { festivals } from "@/lib/festivals-data"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function FestivalsGrid() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFestivals = festivals.filter(
    (festival) =>
      festival.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      festival.hindiName.includes(searchQuery) ||
      festival.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      festival.deity.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Explore the Festivals
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-pretty">
            Each festival carries centuries of tradition, mythology, and cultural significance. 
            Click on any festival to learn more about its rituals and celebrations.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search festivals by name, deity..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-6 text-base"
            />
          </div>
        </div>

        {/* Grid */}
        {filteredFestivals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFestivals.map((festival) => (
              <FestivalCard key={festival.id} festival={festival} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No festivals found matching &quot;{searchQuery}&quot;
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
