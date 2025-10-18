"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Wifi, Star, Thermometer, Wind, ArrowRight } from "lucide-react"
import type { City } from "@/lib/types"
import Image from "next/image"

interface CityCardProps {
  city: City
}

export function CityCard({ city }: CityCardProps) {
  const getAqiColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-500/10 text-green-700 dark:text-green-400"
      case "moderate":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
      case "poor":
        return "bg-red-500/10 text-red-700 dark:text-red-400"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getAqiLabel = (status: string) => {
    switch (status) {
      case "good":
        return "좋음"
      case "moderate":
        return "보통"
      case "poor":
        return "나쁨"
      default:
        return status
    }
  }

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={city.image || "/placeholder.svg"}
          alt={`${city.name}, ${city.country}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder.svg";
          }}
        />
        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">🏆 #{city.rank}</Badge>
      </div>

      <CardContent className="p-5 space-y-3">
        <div>
          <h3 className="text-xl font-semibold mb-1">{city.name}</h3>
          <p className="text-sm text-muted-foreground">{city.country}</p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium">${city.costPerMonth.toLocaleString()}/월</span>
          </div>

          <div className="flex items-center gap-2">
            <Wifi className="w-4 h-4 text-muted-foreground" />
            <span>{city.internetSpeed} Mbps</span>
          </div>

          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span>{city.rating}/5</span>
          </div>

          <div className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-muted-foreground" />
            <span>
              {city.weatherEmoji} {city.temperature}°C
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-muted-foreground" />
            <span>AQI {city.aqi}</span>
            <Badge variant="secondary" className={getAqiColor(city.aqiStatus)}>
              {getAqiLabel(city.aqiStatus)}
            </Badge>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button variant="ghost" className="w-full group/btn">
          상세 보기
          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </CardFooter>
    </Card>
  )
}
