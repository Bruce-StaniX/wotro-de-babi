
import { useState, useEffect, useMemo, useCallback } from 'react';
import { Hotel } from '@/types/hotel';
import { establishmentService } from '@/services/establishmentService';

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

  // Fonction de chargement simplifiée et sécurisée
  const loadHotels = useCallback(() => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Charger depuis le service
      establishmentService.loadFromLocalStorage();
      const loadedHotels = establishmentService.getAllEstablishments();
      
      // Validation simple
      const validHotels = Array.isArray(loadedHotels) ? loadedHotels.filter(hotel => 
        hotel && typeof hotel === 'object' && hotel.id && hotel.name
      ) : [];
      
      setHotels(validHotels);
      console.log('✅ Hotels loaded successfully:', validHotels.length);
      
    } catch (err) {
      console.error('❌ Error loading hotels:', err);
      setError('Erreur de chargement des établissements');
      setHotels([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Chargement initial une seule fois
  useEffect(() => {
    loadHotels();
  }, [loadHotels]);

  // Filtrage optimisé
  const filteredHotels = useMemo(() => {
    if (!Array.isArray(hotels) || hotels.length === 0) {
      return [];
    }

    let filtered = [...hotels];

    // Filtrer par commune
    if (selectedCommune && selectedCommune.trim() !== '') {
      filtered = filtered.filter(hotel => {
        const hotelCommune = hotel.commune?.trim();
        const selectedCommuneTrimmed = selectedCommune.trim();
        return hotelCommune === selectedCommuneTrimmed;
      });
    }

    // Filtrer par terme de recherche
    if (searchTerm && searchTerm.trim() !== '') {
      const termLower = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(hotel => {
        return (
          hotel.name?.toLowerCase().includes(termLower) ||
          hotel.commune?.toLowerCase().includes(termLower) ||
          (Array.isArray(hotel.amenities) && hotel.amenities.some(amenity => 
            amenity?.toLowerCase().includes(termLower)
          ))
        );
      });
    }

    // Appliquer les autres filtres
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

    if (filters.discretionLevel.length > 0) {
      filtered = filtered.filter(hotel =>
        hotel.discretion && filters.discretionLevel.includes(hotel.discretion)
      );
    }

    if (filters.amenities.length > 0) {
      filtered = filtered.filter(hotel =>
        Array.isArray(hotel.amenities) && 
        filters.amenities.some(amenity => hotel.amenities.includes(amenity))
      );
    }

    // Trier par pertinence
    filtered.sort((a, b) => {
      if (a.certified && !b.certified) return -1;
      if (!a.certified && b.certified) return 1;
      
      const ratingA = typeof a.rating === 'number' ? a.rating : 0;
      const ratingB = typeof b.rating === 'number' ? b.rating : 0;
      return ratingB - ratingA;
    });

    return filtered;
  }, [hotels, searchTerm, selectedCommune, filters]);

  // Callbacks simples
  const handleCommuneChange = useCallback((commune: string) => {
    setSelectedCommune(commune);
  }, []);

  const handleSearchChange = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  const executeSearch = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    
    // Simulation d'une recherche asynchrone
    await new Promise(resolve => setTimeout(resolve, 300));
    
    setIsLoading(false);
  }, []);

  return {
    searchTerm,
    setSearchTerm: handleSearchChange,
    selectedCommune,
    setSelectedCommune: handleCommuneChange,
    filters,
    setFilters,
    filteredHotels,
    isLoading,
    error,
    executeSearch,
    refreshHotels: loadHotels,
    totalHotels: hotels.length
  };
};
