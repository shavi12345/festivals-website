"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, Calendar, Sparkles } from "lucide-react"
import type { Festival } from "@/lib/festivals-data"

interface FestivalCardProps {
  festival: Festival
}

export function FestivalCard({ festival }: FestivalCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <Card className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300">
      <CardHeader className={`${festival.color} text-white p-6 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-2 right-2 text-6xl">{festival.icon}</div>
        </div>
        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white">{festival.name}</h3>
              <p className="text-white/90 text-lg font-medium">{festival.hindiName}</p>
            </div>
            <span className="text-5xl">{festival.icon}</span>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <Calendar className="h-4 w-4" />
            <span className="text-sm text-white/90">{festival.month}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 bg-card">
        <p className="text-muted-foreground leading-relaxed">{festival.description}</p>
        
        <div className="mt-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-sm font-medium text-foreground">Deity: {festival.deity}</span>
        </div>

        {isExpanded && (
          <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Significance</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{festival.significance}</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-3">Traditions & Rituals</h4>
              <div className="flex flex-wrap gap-2">
                {festival.traditions.map((tradition, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary"
                    className="text-xs py-1 px-3"
                  >
                    {tradition}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}

        <Button
          variant="ghost"
          className="w-full mt-4 text-primary hover:text-primary/80"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? (
            <>
              <ChevronUp className="mr-2 h-4 w-4" />
              Show Less
            </>
          ) : (
            <>
              <ChevronDown className="mr-2 h-4 w-4" />
              Learn More
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
