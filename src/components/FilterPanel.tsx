
import { useState } from 'react';
import { Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import PriceRangeFilter from './filters/PriceRangeFilter';
import RatingFilter from './filters/RatingFilter';
import CertificationFilter from './filters/CertificationFilter';
import DiscretionFilter from './filters/DiscretionFilter';
import AmenitiesFilter from './filters/AmenitiesFilter';
import QuartierFilter from './filters/QuartierFilter';
import AmbianceFilter from './filters/AmbianceFilter';
import ServicesFilter from './filters/ServicesFilter';
import FilterHeader from './filters/FilterHeader';

interface FilterPanelProps {
  onFiltersChange: (filters: FilterOptions) => void;
  isOpen: boolean;
  onToggle: () => void;
  isMobile?: boolean;
}

export interface FilterOptions {
  priceRange: [number, number];
  minRating: number;
  certifiedOnly: boolean;
  discretionLevel: string[];
  amenities: string[];
  quartiers: string[];
  ambiances: string[];
  services: string[];
}

const FilterPanel = ({ onFiltersChange, isOpen, onToggle, isMobile = false }: FilterPanelProps) => {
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

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const defaultFilters: FilterOptions = {
      priceRange: [0, 50000],
      minRating: 0,
      certifiedOnly: false,
      discretionLevel: [],
      amenities: [],
      quartiers: [],
      ambiances: [],
      services: []
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  // Sur mobile, afficher le bouton uniquement quand fermé
  if (isMobile && !isOpen) {
    return (
      <Button
        onClick={onToggle}
        variant="outline"
        className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-[#121212]"
      >
        <Filter className="w-4 h-4 mr-2" />
        Filtres avancés
      </Button>
    );
  }

  // Sur desktop, toujours afficher le panel
  // Sur mobile, afficher le panel seulement quand ouvert
  if (!isMobile || isOpen) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <FilterHeader
          onClearFilters={clearFilters}
          onToggle={isMobile ? onToggle : undefined}
          isMobile={isMobile}
        />
        <CardContent className="space-y-6 max-h-96 overflow-y-auto">
          <QuartierFilter
            selectedQuartiers={filters.quartiers}
            onQuartierChange={(quartiers) => handleFilterChange('quartiers', quartiers)}
          />

          <PriceRangeFilter
            priceRange={filters.priceRange}
            onPriceRangeChange={(value) => handleFilterChange('priceRange', value)}
          />

          <AmbianceFilter
            selectedAmbiances={filters.ambiances}
            onAmbianceChange={(ambiances) => handleFilterChange('ambiances', ambiances)}
          />

          <DiscretionFilter
            discretionLevel={filters.discretionLevel}
            onDiscretionChange={(levels) => handleFilterChange('discretionLevel', levels)}
          />

          <ServicesFilter
            selectedServices={filters.services}
            onServicesChange={(services) => handleFilterChange('services', services)}
          />

          <RatingFilter
            minRating={filters.minRating}
            onRatingChange={(rating) => handleFilterChange('minRating', rating)}
          />

          <CertificationFilter
            certifiedOnly={filters.certifiedOnly}
            onCertificationChange={(certified) => handleFilterChange('certifiedOnly', certified)}
          />

          <AmenitiesFilter
            amenities={filters.amenities}
            onAmenitiesChange={(amenities) => handleFilterChange('amenities', amenities)}
          />
        </CardContent>
      </Card>
    );
  }

  return null;
};

export default FilterPanel;
