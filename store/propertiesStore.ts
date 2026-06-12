import { create } from "zustand";
import { Property, PropertiesState } from "@/types";


export const usePropertiesStore = create<PropertiesState>((set) => ({
  featured: [],
  recommended: [],
  loading: false,
  searchQuery: "",
  activeCategory: "All",
  savedIds: [],
  
  minPrice: null,
  maxPrice: null,
  filterBedrooms: null,
  filterBathrooms: null,
  filterModalVisible: false,

  setFeatured: (featured) => set({ featured }),
  setRecommended: (recommended) => set({ recommended }),
  setLoading: (loading) => set({ loading }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setActiveCategory: (activeCategory) => set({ activeCategory }),
  toggleSave: (id) =>
    set((state) => ({
      savedIds: state.savedIds.includes(id)
        ? state.savedIds.filter((savedId) => savedId !== id)
        : [...state.savedIds, id],
    })),
    
  setMinPrice: (minPrice) => set({ minPrice }),
  setMaxPrice: (maxPrice) => set({ maxPrice }),
  setFilterBedrooms: (filterBedrooms) => set({ filterBedrooms }),
  setFilterBathrooms: (filterBathrooms) => set({ filterBathrooms }),
  setFilterModalVisible: (filterModalVisible) => set({ filterModalVisible }),
  
  resetFilters: () => set({
    searchQuery: "",
    activeCategory: "All",
    minPrice: null,
    maxPrice: null,
    filterBedrooms: null,
    filterBathrooms: null,
  }),
  deletePropertyFromStore: (id) => set((state) => ({
    featured: state.featured.filter((p) => p.id !== id),
    recommended: state.recommended.filter((p) => p.id !== id),
  })),
}));
