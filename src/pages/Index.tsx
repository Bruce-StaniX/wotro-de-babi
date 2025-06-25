
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockHotels } from '@/data/mockData';
import { Hotel } from '@/types/hotel';
import Header from '@/components/Header';
import SearchSection from '@/components/SearchSection';
import HotelGrid from '@/components/HotelGrid';
import FilterPanel, { FilterOptions } from '@/components/FilterPanel';
import LoadingSpinner from '@/components/LoadingSpinner';

const Index = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCommune, setSelectedCommune] = useState('');
  const [discreteMode, setDiscreteMode] = useState(
    localStorage.getItem('wotro_discrete_mode') === 'true'
  );
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 50000],
    minRating: 0,
    certifiedOnly: false,
    discretionLevel: [],
    amenities: []
  });

  const toggleDiscreteMode = () => {
    if (!discreteMode) {
      localStorage.setItem('wotro_discrete_mode', 'true');
      setDiscreteMode(true);
    } else {
      localStorage.removeItem('wotro_discrete_mode');
      localStorage.removeItem('wotro_search_history');
      localStorage.removeItem('wotro_viewed_hotels');
      setDiscreteMode(false);
    }
  };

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

  const handleSearch = async () => {
    setIsLoading(true);
    // Simuler une recherche
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  const handleViewDetails = (hotelId: string) => {
    // Sauvegarder dans l'historique si pas en mode discret
    if (!discreteMode) {
      const viewed = JSON.parse(localStorage.getItem('wotro_viewed_hotels') || '[]');
      const hotel = mockHotels.find(h => h.id === hotelId);
      if (hotel && !viewed.find((h: Hotel) => h.id === hotelId)) {
        viewed.unshift(hotel);
        localStorage.setItem('wotro_viewed_hotels', JSON.stringify(viewed.slice(0, 10)));
      }
    }
    
    navigate(`/hotel/${hotelId}`);
  };

  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <Header 
        discreteMode={discreteMode} 
        onToggleDiscreteMode={toggleDiscreteMode} 
      />

      <SearchSection
        searchTerm={searchTerm}
        selectedCommune={selectedCommune}
        onSearchChange={setSearchTerm}
        onCommuneChange={setSelectedCommune}
        onSearch={handleSearch}
      />

      {/* Section principale avec filtres et résultats */}
      <section className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Panel de filtres */}
            <div className="lg:w-80 flex-shrink-0">
              <FilterPanel
                onFiltersChange={handleFiltersChange}
                isOpen={showFilters}
                onToggle={() => setShowFilters(!showFilters)}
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
                    onFiltersChange={handleFiltersChange}
                    isOpen={showFilters}
                    onToggle={() => setShowFilters(!showFilters)}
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
                  onViewDetails={handleViewDetails} 
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 px-4 py-8 mt-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[#F6B800] font-bold text-lg mb-4">Wotro de Babi</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Votre plateforme de réservation discrète en Côte d'Ivoire. 
                Confidentialité garantie, service de qualité.
              </p>
            </div>
            <div>
              <h4 className="text-[#FFF8F0] font-semibold mb-3">Liens utiles</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button 
                    onClick={() => navigate('/about')}
                    className="text-gray-400 hover:text-[#F6B800] transition-colors"
                  >
                    À propos
                  </button>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-[#F6B800] transition-colors">
                    Conditions d'utilisation
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-[#F6B800] transition-colors">
                    Politique de confidentialité
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-[#FFF8F0] font-semibold mb-3">Contact</h4>
              <p className="text-gray-400 text-sm">
                Support: support@wotrodebabi.ci
              </p>
              <p className="text-gray-400 text-sm">
                Partenaires: partenaires@wotrodebabi.ci
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 Wotro de Babi. Tous droits réservés. Votre confidentialité, notre priorité.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
