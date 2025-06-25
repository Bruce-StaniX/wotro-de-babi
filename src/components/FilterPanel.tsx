
import { useState } from 'react';
import { Filter, Star, Shield, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';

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
}

const FilterPanel = ({ onFiltersChange, isOpen, onToggle, isMobile = false }: FilterPanelProps) => {
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 50000],
    minRating: 0,
    certifiedOnly: false,
    discretionLevel: [],
    amenities: []
  });

  const amenitiesList = ['WiFi', 'Climatisation', 'Parking', 'Parking discret', 'Room service'];
  const discretionLevels = [
    { value: 'high', label: 'Très discret' },
    { value: 'medium', label: 'Modérément discret' },
    { value: 'low', label: 'Standard' }
  ];

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const toggleAmenity = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    handleFilterChange('amenities', newAmenities);
  };

  const toggleDiscretion = (level: string) => {
    const newLevels = filters.discretionLevel.includes(level)
      ? filters.discretionLevel.filter(l => l !== level)
      : [...filters.discretionLevel, level];
    handleFilterChange('discretionLevel', newLevels);
  };

  const clearFilters = () => {
    const defaultFilters: FilterOptions = {
      priceRange: [0, 50000],
      minRating: 0,
      certifiedOnly: false,
      discretionLevel: [],
      amenities: []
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
        Filtres
      </Button>
    );
  }

  // Sur desktop, toujours afficher le panel
  if (!isMobile || isOpen) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-[#FFF8F0] text-lg">Filtres</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-gray-400 hover:text-[#FFF8F0]"
            >
              Effacer
            </Button>
            {isMobile && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggle}
                className="text-gray-400 hover:text-[#FFF8F0]"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Prix */}
          <div>
            <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
              Prix par nuit: {filters.priceRange[0].toLocaleString()} - {filters.priceRange[1].toLocaleString()} FCFA
            </label>
            <Slider
              value={filters.priceRange}
              onValueChange={(value) => handleFilterChange('priceRange', value as [number, number])}
              max={50000}
              min={0}
              step={1000}
              className="w-full"
            />
          </div>

          {/* Note minimale */}
          <div>
            <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
              Note minimale
            </label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((rating) => (
                <Button
                  key={rating}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleFilterChange('minRating', rating === filters.minRating ? 0 : rating)}
                  className={`p-1 ${rating <= filters.minRating ? 'text-[#F6B800]' : 'text-gray-400'}`}
                >
                  <Star className="w-4 h-4" fill={rating <= filters.minRating ? 'currentColor' : 'none'} />
                </Button>
              ))}
            </div>
          </div>

          {/* Certifié uniquement */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-[#FFF8F0]">Certifiés uniquement</label>
            <Button
              variant={filters.certifiedOnly ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterChange('certifiedOnly', !filters.certifiedOnly)}
              className={filters.certifiedOnly ? 'bg-[#F6B800] text-[#121212]' : 'border-gray-600'}
            >
              <Shield className="w-3 h-3 mr-1" />
              {filters.certifiedOnly ? 'Oui' : 'Non'}
            </Button>
          </div>

          {/* Niveau de discrétion */}
          <div>
            <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
              Niveau de discrétion
            </label>
            <div className="flex flex-wrap gap-2">
              {discretionLevels.map((level) => (
                <Badge
                  key={level.value}
                  variant={filters.discretionLevel.includes(level.value) ? "default" : "outline"}
                  className={`cursor-pointer ${
                    filters.discretionLevel.includes(level.value)
                      ? 'bg-[#F6B800] text-[#121212]'
                      : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                  }`}
                  onClick={() => toggleDiscretion(level.value)}
                >
                  {level.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Équipements */}
          <div>
            <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
              Équipements
            </label>
            <div className="flex flex-wrap gap-2">
              {amenitiesList.map((amenity) => (
                <Badge
                  key={amenity}
                  variant={filters.amenities.includes(amenity) ? "default" : "outline"}
                  className={`cursor-pointer ${
                    filters.amenities.includes(amenity)
                      ? 'bg-[#F6B800] text-[#121212]'
                      : 'border-gray-600 text-gray-300 hover:bg-gray-700'
                  }`}
                  onClick={() => toggleAmenity(amenity)}
                >
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return null;
};

export default FilterPanel;
