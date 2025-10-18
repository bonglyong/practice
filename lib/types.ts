export interface City {
  id: string
  name: string
  nameEn: string
  country: string
  countryEn: string
  continent: string
  rank: number
  image: string
  costPerMonth: number
  internetSpeed: number
  rating: number
  temperature: number
  aqi: number
  aqiStatus: "good" | "moderate" | "poor"
  weatherEmoji: string
  slug: string
}
