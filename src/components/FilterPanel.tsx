
import { useState } from 'react';
import { Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import PriceRangeFilter from './filters/PriceRangeFilter';
import RatingFilter from './filters/RatingFilter';
import CertificationFilter from './filters/CertificationFilter';
import DiscretionFilter from './filters/DiscretionFilter';
import AmenitiesFilter from './filters/AmenitiesFilter';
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
    ambiances: [],
    services: []
  });

  const [isDesktopOpen, setIsDesktopOpen] = useState(false);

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

  // Sur desktop, afficher le panel collapsible
  if (!isMobile) {
    return (
      <Collapsible open={isDesktopOpen} onOpenChange={setIsDesktopOpen}>
        <CollapsibleTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-[#121212] mb-4"
          >
            <div className="flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filtres avancés
            </div>
            {isDesktopOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <Card className="bg-gray-800 border-gray-700">
            <FilterHeader
              onClearFilters={clearFilters}
            />
            <CardContent className="space-y-6 max-h-96 overflow-y-auto">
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
        </CollapsibleContent>
      </Collapsible>
    );
  }

  // Sur mobile, afficher le panel quand ouvert
  if (isMobile && isOpen) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <FilterHeader
          onClearFilters={clearFilters}
          onToggle={onToggle}
          isMobile={isMobile}
        />
        <CardContent className="space-y-6 max-h-96 overflow-y-auto">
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
