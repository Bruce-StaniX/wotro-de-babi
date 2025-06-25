
import { Hotel } from '@/types/hotel';
import HotelGrid from './HotelGrid';
import FilterPanel, { FilterOptions } from './FilterPanel';
import LoadingSpinner from './LoadingSpinner';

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

            {isLoading ? (
              <div className="py-12">
                <LoadingSpinner size="lg" />
                <p className="text-center text-gray-400 mt-4">Recherche en cours...</p>
              </div>
            ) : (
              <HotelGrid 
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
