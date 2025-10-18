"use client"
import { Button } from "@/components/ui/button"
import { useCityStore } from "@/lib/store"

const continents = [
  { id: "all", label: "🌎 전체", emoji: "🌎" },
  { id: "north-america", label: "🌎 북미", emoji: "🌎" },
  { id: "latin-america", label: "💃 라틴아메리카", emoji: "💃" },
  { id: "europe", label: "🇪🇺 유럽", emoji: "🇪🇺" },
  { id: "africa", label: "🌍 아프리카", emoji: "🌍" },
  { id: "middle-east", label: "🕌 중동", emoji: "🕌" },
  { id: "asia", label: "⛩️ 아시아", emoji: "⛩️" },
  { id: "oceania", label: "🏄 오세아니아", emoji: "🏄" },
]

export function ContinentFilter() {
  const { selectedContinent, setSelectedContinent } = useCityStore()

  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-center">대륙별 도시 탐색</h2>
      <div className="flex flex-wrap gap-3 justify-center">
        {continents.map((continent) => (
          <Button
            key={continent.id}
            variant={selectedContinent === continent.id ? "default" : "outline"}
            size="lg"
            className="rounded-full px-6 transition-all hover:scale-105"
            onClick={() => setSelectedContinent(continent.id)}
          >
            {continent.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
