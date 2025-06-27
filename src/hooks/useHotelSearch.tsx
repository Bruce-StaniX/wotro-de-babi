
import { useState, useCallback } from 'react';
import { hotelService } from '@/services/hotelService';
import { typesenseService } from '@/services/typesenseService';
import { Hotel } from '@/types/hotel';
import { useToast } from '@/hooks/use-toast';

interface SearchFilters {
  commune?: string;
  priceRange?: { min: number; max: number };
  amenities?: string[];
  rating?: number;
  discretion?: string;
  location?: { lat: number; lng: number; radius: number };
}

export const useHotelSearch = () => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const { toast } = useToast();

  const searchHotels = useCallback(async (
    query: string = '',
    filters: SearchFilters = {},
    pageNum: number = 1,
    useTypesense: boolean = true
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      let result;
      
      if (useTypesense && query.trim()) {
        // Utiliser Typesense pour la recherche avancée
        const typesenseResult = await typesenseService.searchHotels({
          q: query,
          query_by: 'name,description,commune,amenities',
          filter_by: buildTypesenseFilter(filters),
          page: pageNum,
          per_page: 20,
        });
        
        result = {
          hotels: typesenseResult.hits?.map((hit: any) => hit.document) || [],
          total: typesenseResult.found || 0,
          page: pageNum,
          limit: 20,
        };
      } else {
        // Utiliser l'API NestJS
        result = await hotelService.searchHotels(query, filters, pageNum, 20);
      }

      setHotels(result.hotels);
      setTotal(result.total);
      setPage(pageNum);
    } catch (err) {
      const errorMessage = 'Erreur lors de la recherche des hôtels';
      setError(errorMessage);
      toast({
        title: "Erreur de recherche",
        description: errorMessage,
        variant: "destructive",
      });
      console.error('Erreur recherche hôtels:', err);
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const getNearbyHotels = useCallback(async (
    latitude: number,
    longitude: number,
    radius: number = 5
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      // Essayer d'abord avec Typesense pour la recherche géographique
      let result;
      try {
        const typesenseResult = await typesenseService.searchNearby(latitude, longitude, radius);
        result = typesenseResult.hits?.map((hit: any) => hit.document) || [];
      } catch (typesenseError) {
        // Fallback vers l'API NestJS
        result = await hotelService.getNearbyHotels(latitude, longitude, radius);
      }

      setHotels(result);
      setTotal(result.length);
      setPage(1);
    } catch (err) {
      const errorMessage = 'Erreur lors de la recherche géographique';
      setError(errorMessage);
      toast({
        title: "Erreur de géolocalisation",
        description: errorMessage,
        variant: "destructive",
      });
      console.error('Erreur recherche géographique:', err);
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const getHotelsByCommune = useCallback(async (commune: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await hotelService.getHotelsByCommune(commune);
      setHotels(result);
      setTotal(result.length);
      setPage(1);
    } catch (err) {
      const errorMessage = `Erreur lors de la recherche dans ${commune}`;
      setError(errorMessage);
      toast({
        title: "Erreur de recherche",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const autocomplete = useCallback(async (query: string) => {
    try {
      return await typesenseService.autocomplete(query);
    } catch (err) {
      console.error('Erreur autocomplétion:', err);
      return [];
    }
  }, []);

  const buildTypesenseFilter = (filters: SearchFilters): string => {
    const filterParts: string[] = [];

    if (filters.commune) {
      filterParts.push(`commune:=${filters.commune}`);
    }

    if (filters.priceRange) {
      filterParts.push(`pricePerNight:>=${filters.priceRange.min} && pricePerNight:<=${filters.priceRange.max}`);
    }

    if (filters.rating) {
      filterParts.push(`rating:>=${filters.rating}`);
    }

    if (filters.discretion) {
      filterParts.push(`discretion:=${filters.discretion}`);
    }

    if (filters.amenities && filters.amenities.length > 0) {
      const amenitiesFilter = filters.amenities.map(a => `amenities:=${a}`).join(' || ');
      filterParts.push(`(${amenitiesFilter})`);
    }

    return filterParts.join(' && ');
  };

  return {
    hotels,
    isLoading,
    error,
    total,
    page,
    searchHotels,
    getNearbyHotels,
    getHotelsByCommune,
    autocomplete,
  };
};
