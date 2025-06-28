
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
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 50000],
    minRating: 0,
    certifiedOnly: false,
    discretionLevel: [],
    amenities: [],
    ambiances: [],
    services: []
  });

  // Charger les hôtels au démarrage et écouter les changements
  useEffect(() => {
    const loadHotels = () => {
      setIsLoading(true);
      try {
        establishmentService.loadFromLocalStorage();
        const loadedHotels = establishmentService.getAllEstablishments();
        setHotels(loadedHotels);
        console.log('✅ Hôtels chargés avec succès:', loadedHotels.length);
      } catch (error) {
        console.error('❌ Erreur lors du chargement des hôtels:', error);
        // En cas d'erreur, garder un tableau vide plutôt que de planter
        setHotels([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadHotels();

    // Écouter les changements dans le localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'wotro_establishments') {
        loadHotels();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Optimisation du filtrage avec useMemo et debouncing
  const filteredHotels = useMemo(() => {
    try {
      let filtered = [...hotels];
      
      console.log('🔍 Début du filtrage:', {
        totalHotels: hotels.length,
        searchTerm,
        selectedCommune,
        filters
      });

      // Filtrer par commune seulement si une commune est sélectionnée
      if (selectedCommune && selectedCommune.trim() !== '') {
        filtered = filtered.filter(hotel => {
          const matches = hotel.commune === selectedCommune;
          return matches;
        });
        console.log(`📍 Après filtrage par commune "${selectedCommune}":`, filtered.length, 'résultats');
      }

      // Filtrer par terme de recherche avec amélioration
      if (searchTerm && searchTerm.trim() !== '') {
        const termLower = searchTerm.toLowerCase().trim();
        filtered = filtered.filter(hotel =>
          hotel.name.toLowerCase().includes(termLower) ||
          hotel.commune.toLowerCase().includes(termLower) ||
          hotel.amenities.some(amenity => amenity.toLowerCase().includes(termLower))
        );
        console.log(`🔎 Après filtrage par terme "${searchTerm}":`, filtered.length, 'résultats');
      }

      // Filtrer par gamme de prix
      filtered = filtered.filter(hotel =>
        hotel.pricePerHour >= filters.priceRange[0] &&
        hotel.pricePerHour <= filters.priceRange[1]
      );

      // Filtrer par note minimale
      if (filters.minRating > 0) {
        filtered = filtered.filter(hotel => hotel.rating >= filters.minRating);
      }

      // Filtrer par certification
      if (filters.certifiedOnly) {
        filtered = filtered.filter(hotel => hotel.certified);
      }

      // Filtrer par niveau de discrétion
      if (filters.discretionLevel.length > 0) {
        filtered = filtered.filter(hotel =>
          filters.discretionLevel.includes(hotel.discretion)
        );
      }

      // Filtrer par équipements
      if (filters.amenities.length > 0) {
        filtered = filtered.filter(hotel =>
          filters.amenities.some(amenity => hotel.amenities.includes(amenity))
        );
      }

      // Trier par pertinence et note
      filtered.sort((a, b) => {
        // Prioriser les établissements certifiés
        if (a.certified && !b.certified) return -1;
        if (!a.certified && b.certified) return 1;
        
        // Puis par note
        return b.rating - a.rating;
      });

      console.log('✨ Résultat final du filtrage:', filtered.length, 'hôtels');
      return filtered;
    } catch (error) {
      console.error('❌ Erreur lors du filtrage:', error);
      return [];
    }
  }, [hotels, searchTerm, selectedCommune, filters]);

  // Callback optimisé pour la sélection de commune
  const handleCommuneChange = useCallback((commune: string) => {
    console.log('🏘️ Hook - Sélection de commune:', commune || 'Toutes les communes');
    setSelectedCommune(commune);
  }, []);

  // Callback optimisé pour la recherche
  const handleSearchChange = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  // Fonction de recherche avec feedback utilisateur
  const executeSearch = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    
    return new Promise<void>((resolve, reject) => {
      try {
        setTimeout(() => {
          console.log('🚀 Exécution de la recherche avec:', {
            searchTerm,
            selectedCommune: selectedCommune || 'Toutes les communes',
            totalHotels: hotels.length,
            filteredResults: filteredHotels.length
          });
          setIsLoading(false);
          resolve();
        }, 300); // Simulation d'un délai de recherche pour l'UX
      } catch (error) {
        console.error('❌ Erreur lors de executeSearch:', error);
        setIsLoading(false);
        reject(error);
      }
    });
  }, [searchTerm, selectedCommune, hotels.length, filteredHotels.length]);

  // Fonction de rafraîchissement optimisée
  const refreshHotels = useCallback(() => {
    setIsLoading(true);
    try {
      establishmentService.loadFromLocalStorage();
      const refreshedHotels = establishmentService.getAllEstablishments();
      setHotels(refreshedHotels);
      console.log('🔄 Hôtels rafraîchis:', refreshedHotels.length);
    } catch (error) {
      console.error('❌ Erreur lors du rafraîchissement:', error);
      setHotels([]);
    } finally {
      setIsLoading(false);
    }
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
    executeSearch,
    refreshHotels,
    totalHotels: hotels.length
  };
};
