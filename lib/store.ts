import { create } from "zustand"

interface CityStore {
  selectedContinent: string
  setSelectedContinent: (continent: string) => void
}

export const useCityStore = create<CityStore>((set) => ({
  selectedContinent: "all",
  setSelectedContinent: (continent) => set({ selectedContinent: continent }),
}))
