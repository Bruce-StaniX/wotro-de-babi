
import { useState, useEffect, useMemo } from 'react';
import { Hotel } from '@/types/hotel';
import { mockHotels } from '@/data/mockData';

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
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 50000],
    minRating: 0,
    certifiedOnly: false,
    discretionLevel: [],
    amenities: [],
    ambiances: [],
    services: []
  });

  // Chargement simple et unique
  useEffect(() => {
    const loadHotels = () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Charger depuis localStorage ou utiliser les données par défaut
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
        
      } catch (err) {
        console.error('❌ Error loading hotels:', err);
        setError('Erreur de chargement');
        setHotels(mockHotels); // Fallback
      } finally {
        setIsLoading(false);
      }
    };

    loadHotels();
  }, []); // Pas de dépendances, exécution unique

  // Filtrage simple
  const filteredHotels = useMemo(() => {
    if (!Array.isArray(hotels)) return [];

    let filtered = hotels.filter(hotel => hotel && hotel.id && hotel.name);

    // Filtrer par commune
    if (selectedCommune && selectedCommune.trim()) {
      filtered = filtered.filter(hotel => 
        hotel.commune && hotel.commune.trim() === selectedCommune.trim()
      );
    }

    // Filtrer par terme de recherche
    if (searchTerm && searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(hotel =>
        (hotel.name && hotel.name.toLowerCase().includes(term)) ||
        (hotel.commune && hotel.commune.toLowerCase().includes(term)) ||
        (hotel.amenities && hotel.amenities.some(a => a.toLowerCase().includes(term)))
      );
    }

    // Autres filtres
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
  }, [hotels, searchTerm, selectedCommune, filters]);

  // Fonctions de mise à jour simples
  const updateSearchTerm = (term: string) => {
    setSearchTerm(term);
  };

  const updateSelectedCommune = (commune: string) => {
    setSelectedCommune(commune);
  };

  const executeSearch = async () => {
    setIsLoading(true);
    // Simulation d'une recherche
    await new Promise(resolve => setTimeout(resolve, 200));
    setIsLoading(false);
  };

  return {
    searchTerm,
    setSearchTerm: updateSearchTerm,
    selectedCommune,
    setSelectedCommune: updateSelectedCommune,
    filters,
    setFilters,
    filteredHotels,
    isLoading,
    error,
    executeSearch,
    totalHotels: hotels.length
  };
};
