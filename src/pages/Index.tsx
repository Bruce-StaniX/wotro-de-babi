
import { useState } from 'react';
import { mockHotels } from '@/data/mockData';
import { Hotel } from '@/types/hotel';
import Header from '@/components/Header';
import SearchSection from '@/components/SearchSection';
import HotelGrid from '@/components/HotelGrid';

const Index = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCommune, setSelectedCommune] = useState('');
  const [discreteMode, setDiscreteMode] = useState(false);
  const [filteredHotels, setFilteredHotels] = useState(mockHotels);

  const toggleDiscreteMode = () => {
    if (!discreteMode) {
      // Activer le mode discret
      localStorage.setItem('wotro_discrete_mode', 'true');
      setDiscreteMode(true);
    } else {
      // Désactiver le mode discret et effacer l'historique
      localStorage.removeItem('wotro_discrete_mode');
      localStorage.removeItem('wotro_search_history');
      localStorage.removeItem('wotro_viewed_hotels');
      setDiscreteMode(false);
    }
  };

  const handleSearch = (term: string, commune: string) => {
    let filtered = mockHotels;
    
    if (term) {
      filtered = filtered.filter(hotel => 
        hotel.name.toLowerCase().includes(term.toLowerCase()) ||
        hotel.commune.toLowerCase().includes(term.toLowerCase())
      );
    }
    
    if (commune) {
      filtered = filtered.filter(hotel => hotel.commune === commune);
    }
    
    setFilteredHotels(filtered);
  };

  const handleSearchTermChange = (term: string) => {
    setSearchTerm(term);
    handleSearch(term, selectedCommune);
  };

  const handleCommuneChange = (commune: string) => {
    setSelectedCommune(commune);
    handleSearch(searchTerm, commune);
  };

  const handleViewDetails = (hotelId: string) => {
    console.log('Voir détails:', hotelId);
  };

  const handleSearchClick = () => {
    handleSearch(searchTerm, selectedCommune);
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
        onSearchChange={handleSearchTermChange}
        onCommuneChange={handleCommuneChange}
        onSearch={handleSearchClick}
      />

      {/* Hotels Grid */}
      <section className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <HotelGrid 
            hotels={filteredHotels} 
            onViewDetails={handleViewDetails} 
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 px-4 py-8 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-[#F6B800] font-bold text-lg mb-2">Wotro de Babi</h3>
          <p className="text-gray-400 text-sm">Votre confidentialité, notre priorité</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
