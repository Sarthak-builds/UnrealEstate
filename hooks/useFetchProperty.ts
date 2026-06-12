import { useState, useEffect } from "react";
import { Property } from "@/types";
import { fetchPropertyById } from "@/services/properties";

export const useFetchProperty = (id: string) => {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPropertyById(id);
        setProperty(data);
      } catch (err: any) {
        console.error(`[useFetchProperty] Failed to fetch property ${id}:`, err);
        setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      load();
    }
  }, [id]);

  return { property, loading, error };
};
