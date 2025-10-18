"use client"

import { useCityStore } from "@/lib/store"
import { CityCard } from "@/components/city-card"
import { cities } from "@/lib/data"

export function CityGrid() {
  const { selectedContinent } = useCityStore()

  const filteredCities =
    selectedContinent === "all" ? cities : cities.filter((city) => city.continent === selectedContinent)

  if (filteredCities.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-muted-foreground">해당 대륙에 도시가 없습니다</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredCities.map((city) => (
        <CityCard key={city.id} city={city} />
      ))}
    </div>
  )
}
