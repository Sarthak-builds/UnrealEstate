import { useCallback } from "react";
import { usePropertiesStore } from "@/store/propertiesStore";
import { fetchAllProperties } from "@/services/properties";

export const useFetchProperties = () => {
  const setFeatured = usePropertiesStore((state) => state.setFeatured);
  const setRecommended = usePropertiesStore((state) => state.setRecommended);
  const setLoading = usePropertiesStore((state) => state.setLoading);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchAllProperties();
      setFeatured(data.featured);
      setRecommended(data.recommended);
    } catch (error) {
      console.error("[useFetchProperties] Failed to load properties:", error);
    } finally {
      setLoading(false);
    }
  }, [setFeatured, setRecommended, setLoading]);

  return { load };
};
