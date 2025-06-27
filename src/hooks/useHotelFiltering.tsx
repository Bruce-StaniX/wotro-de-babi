
import { useState, useMemo } from 'react';
import { mockHotels } from '@/data/mockData';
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

  const executeSearch = () => {
    setActiveSearchTerm(searchTerm);
    setActiveCommune(selectedCommune);
  };

  const filteredHotels = useMemo(() => {
    let filtered = mockHotels;
    
    // Filtrage par terme de recherche actif
    if (activeSearchTerm) {
      filtered = filtered.filter(hotel => 
        hotel.name.toLowerCase().includes(activeSearchTerm.toLowerCase()) ||
        hotel.commune.toLowerCase().includes(activeSearchTerm.toLowerCase())
      );
    }
    
    // Filtrage par commune active
    if (activeCommune) {
      filtered = filtered.filter(hotel => hotel.commune === activeCommune);
    }
    
    // Filtrage par quartiers sélectionnés
    if (filters.quartiers.length > 0) {
      filtered = filtered.filter(hotel => 
        filters.quartiers.includes(hotel.commune)
      );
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
    
    // Filtrage par équipements (améliorer la correspondance)
    if (filters.amenities.length > 0) {
      filtered = filtered.filter(hotel =>
        filters.amenities.some(amenity => hotel.amenities.includes(amenity))
      );
    }
    
    // Filtrage par services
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
  }, [activeSearchTerm, activeCommune, filters]);

  return {
    searchTerm,
    setSearchTerm,
    selectedCommune,
    setSelectedCommune,
    filters,
    setFilters,
    filteredHotels,
    executeSearch
  };
};
