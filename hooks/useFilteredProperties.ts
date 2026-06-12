import { usePropertiesStore } from "@/store/propertiesStore";
import { Property } from "@/types";

export const useFilteredProperties = () => {
  const featured = usePropertiesStore((state) => state.featured);
  const recommended = usePropertiesStore((state) => state.recommended);
  const searchQuery = usePropertiesStore((state) => state.searchQuery);
  const activeCategory = usePropertiesStore((state) => state.activeCategory);
  
  
  const minPrice = usePropertiesStore((state) => state.minPrice);
  const maxPrice = usePropertiesStore((state) => state.maxPrice);
  const filterBedrooms = usePropertiesStore((state) => state.filterBedrooms);
  const filterBathrooms = usePropertiesStore((state) => state.filterBathrooms);

  const getFiltered = (list: Property[], applySearch = false) => {
    return list.filter((item) => {
      
      const matchesCategory =
        activeCategory === "All" ||
        item.type.toLowerCase() === activeCategory.toLowerCase();
        
      
      const matchesSearch =
        !applySearch ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
        
      
      const matchesMinPrice = minPrice === null || item.price >= minPrice;
      
      
      const matchesMaxPrice = maxPrice === null || item.price <= maxPrice;
      
      
      const matchesBedrooms =
        filterBedrooms === null ||
        (filterBedrooms === 5 ? item.bedrooms >= 5 : item.bedrooms === filterBedrooms);
        
      
      const matchesBathrooms =
        filterBathrooms === null ||
        (filterBathrooms === 4 ? item.bathrooms >= 4 : item.bathrooms === filterBathrooms);

      return (
        matchesCategory &&
        matchesSearch &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesBedrooms &&
        matchesBathrooms
      );
    });
  };

  return {
    filteredFeatured: getFiltered(featured, false),
    filteredRecommended: getFiltered(recommended, false),
    filteredSearch: getFiltered([...featured, ...recommended], true),
  };
};
