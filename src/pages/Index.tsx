
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockHotels } from '@/data/mockData';
import { Hotel } from '@/types/hotel';
import Header from '@/components/Header';
import SearchSection from '@/components/SearchSection';
import HotelResultsSection from '@/components/HotelResultsSection';
import Footer from '@/components/Footer';
import { useHotelFiltering } from '@/hooks/useHotelFiltering';

const Index = () => {
  const navigate = useNavigate();
  const [discreteMode, setDiscreteMode] = useState(
    localStorage.getItem('wotro_discrete_mode') === 'true'
  );
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    searchTerm,
    setSearchTerm,
    selectedCommune,
    setSelectedCommune,
    filters,
    setFilters,
    filteredHotels
  } = useHotelFiltering();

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

      <HotelResultsSection
        filteredHotels={filteredHotels}
        searchTerm={searchTerm}
        selectedCommune={selectedCommune}
        isLoading={isLoading}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
        onFiltersChange={setFilters}
        onViewDetails={handleViewDetails}
      />

      <Footer />
    </div>
  );
};

export default Index;
