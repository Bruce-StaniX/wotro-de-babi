
import { useState, useMemo } from 'react';
import { mockHotels } from '@/data/mockData';
import { Hotel } from '@/types/hotel';
import { FilterOptions } from '@/components/FilterPanel';

export const useHotelFiltering = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCommune, setSelectedCommune] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 50000],
    minRating: 0,
    certifiedOnly: false,
    discretionLevel: [],
    amenities: []
  });

  const filteredHotels = useMemo(() => {
    let filtered = mockHotels;
    
    // Filtrage par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(hotel => 
        hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.commune.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filtrage par commune
    if (selectedCommune) {
      filtered = filtered.filter(hotel => hotel.commune === selectedCommune);
    }
    
    // Filtrage par prix
    filtered = filtered.filter(hotel => 
      hotel.pricePerNight >= filters.priceRange[0] && 
      hotel.pricePerNight <= filters.priceRange[1]
    );
    
    // Filtrage par note
    if (filters.minRating > 0) {
      filtered = filtered.filter(hotel => hotel.rating >= filters.minRating);
    }
    
    // Filtrage par certification
    if (filters.certifiedOnly) {
      filtered = filtered.filter(hotel => hotel.certified);
    }
    
    // Filtrage par niveau de discrétion
    if (filters.discretionLevel.length > 0) {
      filtered = filtered.filter(hotel => 
        filters.discretionLevel.includes(hotel.discretion)
      );
    }
    
    // Filtrage par équipements
    if (filters.amenities.length > 0) {
      filtered = filtered.filter(hotel =>
        filters.amenities.every(amenity => hotel.amenities.includes(amenity))
      );
    }
    
    return filtered;
  }, [searchTerm, selectedCommune, filters]);

  return {
    searchTerm,
    setSearchTerm,
    selectedCommune,
    setSelectedCommune,
    filters,
    setFilters,
    filteredHotels
  };
};
