
import { useState, useMemo } from 'react';
import { useHotelSearch } from '@/hooks/useHotelSearch';
import { Hotel } from '@/types/hotel';
import { FilterOptions } from '@/components/FilterPanel';

export const useHotelFiltering = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCommune, setSelectedCommune] = useState('');
  const [activeSearchTerm, setActiveSearchTerm] = useState('');
  const [activeCommune, setActiveCommune] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 50000],
    minRating: 0,
    certifiedOnly: false,
    discretionLevel: [],
    amenities: [],
    quartiers: [],
    ambiances: [],
    services: []
  });

  const { hotels, isLoading, searchHotels, getHotelsByCommune } = useHotelSearch();

  const executeSearch = async () => {
    setActiveSearchTerm(searchTerm);
    setActiveCommune(selectedCommune);

    // Construire les filtres pour l'API
    const searchFilters = {
      commune: selectedCommune || undefined,
      priceRange: {
        min: filters.priceRange[0],
        max: filters.priceRange[1]
      },
      rating: filters.minRating > 0 ? filters.minRating : undefined,
      discretion: filters.discretionLevel.length > 0 ? filters.discretionLevel[0] : undefined,
      amenities: filters.amenities.length > 0 ? filters.amenities : undefined,
    };

    if (selectedCommune && !searchTerm) {
      // Recherche par commune uniquement
      await getHotelsByCommune(selectedCommune);
    } else {
      // Recherche générale avec filtres
      await searchHotels(searchTerm, searchFilters, 1, true);
    }
  };

  // Filtrage local supplémentaire pour les critères non supportés par l'API
  const filteredHotels = useMemo(() => {
    let filtered = hotels;
    
    // Filtrage par quartiers sélectionnés (si différent de la commune)
    if (filters.quartiers.length > 0 && !activeCommune) {
      filtered = filtered.filter(hotel => 
        filters.quartiers.includes(hotel.commune)
      );
    }
    
    // Filtrage par certification
    if (filters.certifiedOnly) {
      filtered = filtered.filter(hotel => hotel.certified);
    }
    
    // Filtrage par services (améliorer la correspondance)
    if (filters.services.length > 0) {
      filtered = filtered.filter(hotel => {
        const hotelServices = hotel.amenities.map(a => a.toLowerCase().replace(' ', '_'));
        return filters.services.some(service => 
          hotelServices.includes(service) || 
          hotel.amenities.some(amenity => 
            amenity.toLowerCase().includes(service.replace('_', ' '))
          )
        );
      });
    }
    
    return filtered;
  }, [hotels, filters, activeCommune]);

  return {
    searchTerm,
    setSearchTerm,
    selectedCommune,
    setSelectedCommune,
    filters,
    setFilters,
    filteredHotels,
    isLoading,
    executeSearch
  };
};
