
import { useState, useCallback } from 'react';
import { typesenseSearchService } from '@/services/typesenseSearchService';
import { Hotel } from '@/types/hotel';

interface UseTypesenseSearchReturn {
  hotels: Hotel[];
  isLoading: boolean;
  error: string | null;
  totalFound: number;
  searchTime: number;
  searchHotels: (query: string, filters?: Record<string, any>) => Promise<void>;
  searchNearby: (lat: number, lng: number, radius?: number) => Promise<void>;
  autocomplete: (query: string) => Promise<Array<{ name: string; commune: string }>>;
}

export const useTypesenseSearch = (): UseTypesenseSearchReturn => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalFound, setTotalFound] = useState(0);
  const [searchTime, setSearchTime] = useState(0);

  const searchHotels = useCallback(async (query: string, filters?: Record<string, any>) => {
    setIsLoading(true);
    setError(null);

    try {
      let filterBy = '';
      if (filters) {
        const filterParts = [];
        
        if (filters.commune) {
          filterParts.push(`commune:=${filters.commune}`);
        }
        
        if (filters.priceRange) {
          filterParts.push(`pricePerHour:>=${filters.priceRange[0]} && pricePerHour:<=${filters.priceRange[1]}`);
        }
        
        if (filters.minRating) {
          filterParts.push(`rating:>=${filters.minRating}`);
        }
        
        if (filters.certifiedOnly) {
          filterParts.push('certified:=true');
        }
        
        if (filters.amenities?.length > 0) {
          const amenityFilter = filters.amenities.map((a: string) => `amenities:=${a}`).join(' || ');
          filterParts.push(`(${amenityFilter})`);
        }
        
        filterBy = filterParts.join(' && ');
      }

      const response = await typesenseSearchService.searchHotels({
        q: query,
        filterBy,
        sortBy: 'rating:desc',
      });

      setHotels(response.hits.map(hit => hit.document));
      setTotalFound(response.found);
      setSearchTime(response.search_time_ms);
    } catch (err) {
      setError('Erreur lors de la recherche');
      console.error('Search error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const searchNearby = useCallback(async (lat: number, lng: number, radius: number = 5) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await typesenseSearchService.searchNearby(lat, lng, radius);
      setHotels(response.hits.map(hit => hit.document));
      setTotalFound(response.found);
      setSearchTime(response.search_time_ms);
    } catch (err) {
      setError('Erreur lors de la recherche géographique');
      console.error('Nearby search error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const autocomplete = useCallback(async (query: string) => {
    try {
      return await typesenseSearchService.autocomplete(query);
    } catch (err) {
      console.error('Autocomplete error:', err);
      return [];
    }
  }, []);

  return {
    hotels,
    isLoading,
    error,
    totalFound,
    searchTime,
    searchHotels,
    searchNearby,
    autocomplete,
  };
};
