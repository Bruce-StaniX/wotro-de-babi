
import { Hotel } from '@/types/hotel';
import HotelGrid from './HotelGrid';
import HotelMapView from './maps/HotelMapView';
import FilterPanel, { FilterOptions } from './FilterPanel';
import LoadingSpinner from './LoadingSpinner';
import { Button } from './ui/button';
import { Map, Grid } from 'lucide-react';
import { useState } from 'react';

interface HotelResultsSectionProps {
  filteredHotels: Hotel[];
  searchTerm: string;
  selectedCommune: string;
  isLoading: boolean;
  showFilters: boolean;
  onToggleFilters: () => void;
  onFiltersChange: (filters: FilterOptions) => void;
  onViewDetails: (hotelId: string) => void;
}

const HotelResultsSection = ({
  filteredHotels,
  searchTerm,
  selectedCommune,
  isLoading,
  showFilters,
  onToggleFilters,
  onFiltersChange,
  onViewDetails
}: HotelResultsSectionProps) => {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  return (
    <section className="px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Panel de filtres */}
          <div className="lg:w-80 flex-shrink-0">
            <FilterPanel
              onFiltersChange={onFiltersChange}
              isOpen={showFilters}
              onToggle={onToggleFilters}
              isMobile={false}
            />
          </div>

          {/* Résultats */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold">
                  {filteredHotels.length} établissement{filteredHotels.length !== 1 ? 's' : ''} trouvé{filteredHotels.length !== 1 ? 's' : ''}
                </h2>
                {(searchTerm || selectedCommune) && (
                  <p className="text-gray-400 text-sm mt-1">
                    {searchTerm && `Recherche: "${searchTerm}"`}
                    {searchTerm && selectedCommune && ' • '}
                    {selectedCommune && `Commune: ${selectedCommune}`}
                  </p>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                {/* Boutons de vue */}
                <div className="hidden md:flex border border-gray-600 rounded-lg p-1">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className={viewMode === 'grid' ? 'bg-[#F6B800] text-[#121212]' : 'text-gray-400 hover:text-[#F6B800]'}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'map' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('map')}
                    className={viewMode === 'map' ? 'bg-[#F6B800] text-[#121212]' : 'text-gray-400 hover:text-[#F6B800]'}
                  >
                    <Map className="w-4 h-4" />
                  </Button>
                </div>

                {/* Bouton de filtres mobile */}
                <div className="lg:hidden">
                  <FilterPanel
                    onFiltersChange={onFiltersChange}
                    isOpen={showFilters}
                    onToggle={onToggleFilters}
                    isMobile={true}
                  />
                </div>
              </div>
            </div>

            {isLoading ? (
              <div className="py-12">
                <LoadingSpinner size="lg" />
                <p className="text-center text-gray-400 mt-4">Recherche en cours...</p>
              </div>
            ) : viewMode === 'grid' ? (
              <HotelGrid 
                hotels={filteredHotels} 
                onViewDetails={onViewDetails} 
              />
            ) : (
              <HotelMapView
                hotels={filteredHotels}
                onViewDetails={onViewDetails}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotelResultsSection;
