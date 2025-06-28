
import { useState, useEffect, useMemo } from 'react';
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

// Mapping des grandes villes/communes vers leurs quartiers
const communeMapping: Record<string, string[]> = {
  // Abidjan regroupe plusieurs communes
  'Abidjan': [
    'Cocody', 'Plateau', 'Marcory', 'Yopougon', 'Treichville', 
    'Port-Bouët', 'Adjamé', 'Koumassi', 'Attécoubé', 'Abobo'
  ],
  'Bingerville': ['Bingerville'],
  'Bassam': ['Bassam'],
  'Songon': ['Songon'],
  'Anyama': ['Anyama'],
  'Dabou': ['Dabou'],
  'Jacqueville': ['Jacqueville'],
  'Alépé': ['Alépé'],
  'Bonoua': ['Bonoua'],
  'Azaguié': ['Azaguié'],
  'Assinie': ['Assinie']
};

export const useHotelFiltering = () => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCommune, setSelectedCommune] = useState('');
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
      establishmentService.loadFromLocalStorage();
      setHotels(establishmentService.getAllEstablishments());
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

  const filteredHotels = useMemo(() => {
    let filtered = hotels;

    console.log('Début du filtrage:', {
      totalHotels: hotels.length,
      searchTerm,
      selectedCommune,
      filters
    });

    // Filtrer par commune seulement si une commune est sélectionnée
    if (selectedCommune && selectedCommune.trim() !== '') {
      // Obtenir la liste des quartiers pour cette commune
      const quartiersToMatch = communeMapping[selectedCommune] || [selectedCommune];
      
      filtered = filtered.filter(hotel => {
        // Vérifier si la commune de l'hôtel correspond à la commune sélectionnée
        // ou si elle fait partie des quartiers de cette commune
        const matches = quartiersToMatch.includes(hotel.commune) || hotel.commune === selectedCommune;
        console.log(`Hôtel ${hotel.name} (${hotel.commune}) - Match commune "${selectedCommune}" avec quartiers [${quartiersToMatch.join(', ')}]:`, matches);
        return matches;
      });
      console.log(`Après filtrage par commune "${selectedCommune}":`, filtered.length, 'résultats');
    } else {
      console.log('Aucune commune sélectionnée - Affichage de tous les établissements');
    }

    // Filtrer par terme de recherche
    if (searchTerm) {
      const termLower = searchTerm.toLowerCase();
      filtered = filtered.filter(hotel =>
        hotel.name.toLowerCase().includes(termLower) ||
        hotel.commune.toLowerCase().includes(termLower)
      );
      console.log(`Après filtrage par terme "${searchTerm}":`, filtered.length, 'résultats');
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

    console.log('Résultat final du filtrage:', filtered.length, 'hôtels');
    return filtered;
  }, [hotels, searchTerm, selectedCommune, filters]);

  const executeSearch = () => {
    console.log('Exécution de la recherche avec:', {
      searchTerm,
      selectedCommune: selectedCommune || 'Toutes les communes',
      totalHotels: hotels.length,
      filteredResults: filteredHotels.length
    });
  };

  return {
    searchTerm,
    setSearchTerm,
    selectedCommune,
    setSelectedCommune: (commune: string) => {
      console.log('Hook - Sélection de commune:', commune || 'Toutes les communes');
      setSelectedCommune(commune);
    },
    filters,
    setFilters,
    filteredHotels,
    executeSearch,
    refreshHotels: () => {
      establishmentService.loadFromLocalStorage();
      setHotels(establishmentService.getAllEstablishments());
    }
  };
};
