
import { useState, useEffect, useMemo } from 'react';
import { Hotel } from '@/types/hotel';
import { mockHotels } from '@/data/mockData';
import { useTypesenseSearch } from './useTypesenseSearch';
import { typesenseSearchService } from '@/services/typesenseSearchService';

interface FilterOptions {
  priceRange: [number, number];
  minRating: number;
  certifiedOnly: boolean;
  discretionLevel: string[];
  amenities: string[];
  ambiances: string[];
  services: string[];
}

export const useHotelFiltering = () => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCommune, setSelectedCommune] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useTypesense, setUseTypesense] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 50000],
    minRating: 0,
    certifiedOnly: false,
    discretionLevel: [],
    amenities: [],
    ambiances: [],
    services: []
  });

  const typesenseSearch = useTypesenseSearch();

  // Initialize and index hotels
  useEffect(() => {
    const loadHotels = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const saved = localStorage.getItem('wotro_establishments');
        let loadedHotels = mockHotels;
        
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
              loadedHotels = parsed;
            }
          } catch (parseError) {
            console.warn('Erreur parsing localStorage, utilisation des données par défaut');
          }
        }
        
        setHotels(loadedHotels);
        console.log('✅ Hotels loaded:', loadedHotels.length);

        // Try to initialize Typesense
        try {
          await typesenseSearchService.indexHotels(loadedHotels);
          setUseTypesense(true);
          console.log('✅ Typesense initialized');
        } catch (typesenseError) {
          console.warn('⚠️ Typesense not available, using fallback search');
          setUseTypesense(false);
        }
        
      } catch (err) {
        console.error('❌ Error loading hotels:', err);
        setError('Erreur de chargement');
        setHotels(mockHotels);
      } finally {
        setIsLoading(false);
      }
    };

    loadHotels();
  }, []);

  // Filtered hotels using either Typesense or fallback
  const filteredHotels = useMemo(() => {
    if (useTypesense) {
      return typesenseSearch.hotels;
    }

    // Fallback filtering
    if (!Array.isArray(hotels)) return [];

    let filtered = hotels.filter(hotel => hotel && hotel.id && hotel.name);

    if (selectedCommune && selectedCommune.trim()) {
      filtered = filtered.filter(hotel => 
        hotel.commune && hotel.commune.trim() === selectedCommune.trim()
      );
    }

    if (searchTerm && searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(hotel =>
        (hotel.name && hotel.name.toLowerCase().includes(term)) ||
        (hotel.commune && hotel.commune.toLowerCase().includes(term)) ||
        (hotel.amenities && hotel.amenities.some(a => a.toLowerCase().includes(term)))
      );
    }

    if (filters.priceRange) {
      filtered = filtered.filter(hotel =>
        typeof hotel.pricePerHour === 'number' &&
        hotel.pricePerHour >= filters.priceRange[0] &&
        hotel.pricePerHour <= filters.priceRange[1]
      );
    }

    if (filters.minRating > 0) {
      filtered = filtered.filter(hotel => 
        typeof hotel.rating === 'number' && hotel.rating >= filters.minRating
      );
    }

    if (filters.certifiedOnly) {
      filtered = filtered.filter(hotel => hotel.certified === true);
    }

    return filtered;
  }, [hotels, searchTerm, selectedCommune, filters, useTypesense, typesenseSearch.hotels]);

  const updateSearchTerm = (term: string) => {
    setSearchTerm(term);
  };

  const updateSelectedCommune = (commune: string) => {
    setSelectedCommune(commune);
  };

  const executeSearch = async () => {
    setIsLoading(true);
    
    try {
      if (useTypesense) {
        const searchFilters = {
          commune: selectedCommune,
          priceRange: filters.priceRange,
          minRating: filters.minRating,
          certifiedOnly: filters.certifiedOnly,
          amenities: filters.amenities,
        };
        
        await typesenseSearch.searchHotels(searchTerm || '*', searchFilters);
      } else {
        // Fallback search simulation
        await new Promise(resolve => setTimeout(resolve, 200));
      }
    } catch (error) {
      console.error('Search error:', error);
      setError('Erreur lors de la recherche');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    searchTerm,
    setSearchTerm: updateSearchTerm,
    selectedCommune,
    setSelectedCommune: updateSelectedCommune,
    filters,
    setFilters,
    filteredHotels,
    isLoading: isLoading || typesenseSearch.isLoading,
    error: error || typesenseSearch.error,
    executeSearch,
    totalHotels: useTypesense ? typesenseSearch.totalFound : hotels.length,
    useTypesense,
    searchTime: typesenseSearch.searchTime,
  };
};
