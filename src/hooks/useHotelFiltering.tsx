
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

  // Fonction de chargement sécurisée
  const loadHotels = useCallback(() => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Charger depuis le service
      establishmentService.loadFromLocalStorage();
      const loadedHotels = establishmentService.getAllEstablishments();
      
      // Vérification de sécurité
      if (!Array.isArray(loadedHotels)) {
        throw new Error('Format de données invalide');
      }
      
      // Filtrer les hôtels valides
      const validHotels = loadedHotels.filter(hotel => 
        hotel && 
        typeof hotel === 'object' && 
        hotel.id && 
        hotel.name
      );
      
      setHotels(validHotels);
      console.log('✅ Hotels loaded successfully:', validHotels.length);
      
    } catch (err) {
      console.error('❌ Error loading hotels:', err);
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
      setHotels([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Charger les hôtels au démarrage
  useEffect(() => {
    loadHotels();

    // Écouter les changements dans le localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'wotro_establishments') {
        loadHotels();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [loadHotels]);

  // Filtrage sécurisé avec useMemo
  const filteredHotels = useMemo(() => {
    try {
      if (!Array.isArray(hotels) || hotels.length === 0) {
        return [];
      }

      let filtered = [...hotels];
      
      console.log('🔍 Starting filtering:', {
        totalHotels: hotels.length,
        searchTerm,
        selectedCommune,
        filters
      });

      // Filtrer par commune
      if (selectedCommune && selectedCommune.trim() !== '') {
        filtered = filtered.filter(hotel => {
          const hotelCommune = hotel.commune?.trim();
          const selectedCommuneTrimmed = selectedCommune.trim();
          return hotelCommune === selectedCommuneTrimmed;
        });
        console.log(`📍 After commune filter "${selectedCommune}":`, filtered.length, 'results');
      }

      // Filtrer par terme de recherche
      if (searchTerm && searchTerm.trim() !== '') {
        const termLower = searchTerm.toLowerCase().trim();
        filtered = filtered.filter(hotel => {
          if (!hotel.name && !hotel.commune && !hotel.amenities) return false;
          
          return (
            hotel.name?.toLowerCase().includes(termLower) ||
            hotel.commune?.toLowerCase().includes(termLower) ||
            (Array.isArray(hotel.amenities) && hotel.amenities.some(amenity => 
              amenity?.toLowerCase().includes(termLower)
            ))
          );
        });
        console.log(`🔎 After search term "${searchTerm}":`, filtered.length, 'results');
      }

      // Filtrer par gamme de prix
      if (filters.priceRange) {
        filtered = filtered.filter(hotel =>
          typeof hotel.pricePerHour === 'number' &&
          hotel.pricePerHour >= filters.priceRange[0] &&
          hotel.pricePerHour <= filters.priceRange[1]
        );
      }

      // Filtrer par note minimale
      if (filters.minRating > 0) {
        filtered = filtered.filter(hotel => 
          typeof hotel.rating === 'number' && hotel.rating >= filters.minRating
        );
      }

      // Filtrer par certification
      if (filters.certifiedOnly) {
        filtered = filtered.filter(hotel => hotel.certified === true);
      }

      // Filtrer par niveau de discrétion
      if (filters.discretionLevel.length > 0) {
        filtered = filtered.filter(hotel =>
          hotel.discretion && filters.discretionLevel.includes(hotel.discretion)
        );
      }

      // Filtrer par équipements
      if (filters.amenities.length > 0) {
        filtered = filtered.filter(hotel =>
          Array.isArray(hotel.amenities) && 
          filters.amenities.some(amenity => hotel.amenities.includes(amenity))
        );
      }

      // Trier par pertinence et note
      filtered.sort((a, b) => {
        // Prioriser les établissements certifiés
        if (a.certified && !b.certified) return -1;
        if (!a.certified && b.certified) return 1;
        
        // Puis par note (vérifier que les notes existent)
        const ratingA = typeof a.rating === 'number' ? a.rating : 0;
        const ratingB = typeof b.rating === 'number' ? b.rating : 0;
        return ratingB - ratingA;
      });

      console.log('✨ Final filtering result:', filtered.length, 'hotels');
      return filtered;
      
    } catch (error) {
      console.error('❌ Error during filtering:', error);
      return [];
    }
  }, [hotels, searchTerm, selectedCommune, filters]);

  // Callbacks optimisés
  const handleCommuneChange = useCallback((commune: string) => {
    console.log('🏘️ Commune selection:', commune || 'All communes');
    setSelectedCommune(commune);
  }, []);

  const handleSearchChange = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  // Fonction de recherche avec gestion d'erreur
  const executeSearch = useCallback(async (): Promise<void> => {
    return new Promise<void>((resolve, reject) => {
      try {
        setIsLoading(true);
        
        setTimeout(() => {
          console.log('🚀 Executing search with:', {
            searchTerm,
            selectedCommune: selectedCommune || 'All communes',
            totalHotels: hotels.length,
            filteredResults: filteredHotels.length
          });
          setIsLoading(false);
          resolve();
        }, 300);
      } catch (error) {
        console.error('❌ Error during executeSearch:', error);
        setIsLoading(false);
        reject(error);
      }
    });
  }, [searchTerm, selectedCommune, hotels.length, filteredHotels.length]);

  // Fonction de rafraîchissement
  const refreshHotels = useCallback(() => {
    loadHotels();
  }, [loadHotels]);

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
    refreshHotels,
    totalHotels: hotels.length
  };
};
