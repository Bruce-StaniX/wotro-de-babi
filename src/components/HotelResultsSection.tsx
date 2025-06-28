
import { Hotel } from '@/types/hotel';
import HotelGrid from './HotelGrid';
import HotelMapView from './maps/HotelMapView';
import FilterPanel, { FilterOptions } from './FilterPanel';
import LoadingSpinner from './LoadingSpinner';
import { Button } from './ui/button';
import { Map, Grid, AlertCircle } from 'lucide-react';
import { useState, useMemo } from 'react';

interface HotelResultsSectionProps {
  filteredHotels: Hotel[];
  searchTerm: string;
  selectedCommune: string;
  isLoading: boolean;
  showFilters: boolean;
  onToggleFilters: () => void;
  onFiltersChange: (filters: FilterOptions) => void;
  onViewDetails: (hotelId: string) => void;
  error?: string | null;
}

const HotelResultsSection = ({
  filteredHotels,
  searchTerm,
  selectedCommune,
  isLoading,
  showFilters,
  onToggleFilters,
  onFiltersChange,
  onViewDetails,
  error
}: HotelResultsSectionProps) => {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  // Sécurisation des données
  const safeHotels = useMemo(() => {
    return Array.isArray(filteredHotels) ? filteredHotels.filter(hotel => 
      hotel && typeof hotel === 'object' && hotel.id && hotel.name
    ) : [];
  }, [filteredHotels]);

  // Gestion des erreurs
  if (error) {
    return (
      <section className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-6 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-red-400 mb-2">Erreur de chargement</h2>
            <p className="text-gray-300 mb-4">{error}</p>
            <Button 
              onClick={() => window.location.reload()}
              className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
            >
              Recharger la page
            </Button>
          </div>
        </div>
      </section>
    );
  }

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
                  {safeHotels.length} établissement{safeHotels.length !== 1 ? 's' : ''} trouvé{safeHotels.length !== 1 ? 's' : ''}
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
            ) : safeHotels.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg mb-2">Aucun établissement trouvé</p>
                <p className="text-gray-500">
                  {searchTerm || selectedCommune 
                    ? 'Essayez de modifier vos critères de recherche' 
                    : 'Aucun établissement disponible pour le moment'
                  }
                </p>
              </div>
            ) : viewMode === 'grid' ? (
              <HotelGrid 
                hotels={safeHotels} 
                onViewDetails={onViewDetails} 
              />
            ) : (
              <HotelMapView
                hotels={safeHotels}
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
