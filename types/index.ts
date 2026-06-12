export type PropertyType = "Apartment" | "House" | "Villa" | "Studio";
export type CategoryType = PropertyType | "All";

//this formdstate is created onlyy for the property creation thing we have as an admin
 export interface FormState {
  title:string;
  description:string;
  price:string;
  type:PropertyType;
  bedrooms:number;
  bathrooms:number;
  areaSqft:string;
  address:string;
  city:string;
  latitude:string;
  longitude:string;
  isFeatured:boolean;
  images:string[];
  localImages:string[];
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area_sqft: number;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  images: string[];
  is_featured: boolean;
  is_sold: boolean;
  created_at: string;
}

export interface PropertyFilters {
  searchQuery: string;
  activeCategory: CategoryType;
  minPrice: number | null;
  maxPrice: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
}


export interface PropertiesState {
  featured: Property[];
  recommended: Property[];
  loading: boolean;
  searchQuery: string;
  activeCategory: CategoryType;
  savedIds: string[];
  
  
  minPrice: number | null;
  maxPrice: number | null;
  filterBedrooms: number | null;
  filterBathrooms: number | null;
  filterModalVisible: boolean;
  
  setFeatured: (properties: Property[]) => void;
  setRecommended: (properties: Property[]) => void;
  setLoading: (loading: boolean) => void;
  setSearchQuery: (query: string) => void;
  setActiveCategory: (category: CategoryType) => void;
  toggleSave: (id: string) => void;

  
  
  setMinPrice: (price: number | null) => void;
  setMaxPrice: (price: number | null) => void;
  setFilterBedrooms: (beds: number | null) => void;
  setFilterBathrooms: (baths: number | null) => void;
  setFilterModalVisible: (visible: boolean) => void;
  
  resetFilters: () => void;
  deletePropertyFromStore: (id: string) => void;
}

export interface UserStore {
  isAdmin: boolean;
  hydrated: boolean;
  setIsAdmin: (value: boolean) => void;
  setHydrated: (value: boolean) => void;
}


export interface FeaturedCardProps {
  item: Property;
  onPress: () => void;
  onToggleSave: () => void;
  isSaved: boolean;
}

export interface PropertyCardProps {
  item: Property;
  onPress: () => void;
}

export interface PropertyHeaderProps {
  title: string;
  onBack: () => void;
  isSaved: boolean;
  onToggleSave: () => void;
}

export interface PropertyCarouselProps {
  images: string[];
  width: number;
  activeImageIndex: number;
  setActiveImageIndex: (index: number) => void;
}

export interface PropertyMapProps {
  latitude: number | null;
  longitude: number | null;
  title: string;
  address: string;
  city: string;
  onOpenInMaps: () => void;
}

export interface BookingFloatingBarProps {
  price: number;
  isSold: boolean;
  isAdmin: boolean;
  onBookVisit: () => void;
  onDeleteProperty: () => void;
  onContactAgent: () => void;
}


export type SearchLocalSearchParams = {
  query?: string;
  category?: CategoryType;
  showFilters?: string;
};