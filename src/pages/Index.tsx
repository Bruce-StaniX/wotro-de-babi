
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockHotels } from '@/data/mockData';
import { Hotel } from '@/types/hotel';
import Header from '@/components/Header';
import SearchSection from '@/components/SearchSection';
import HotelResultsSection from '@/components/HotelResultsSection';
import Footer from '@/components/Footer';
import OnboardingFlow from '@/components/OnboardingFlow';
import AdTestPanel from '@/components/ads/AdTestPanel';
import PrivacyModeSelector from '@/components/PrivacyModeSelector';
import ConnectionStatus from '@/components/ConnectionStatus';
import { useHotelFiltering } from '@/hooks/useHotelFiltering';
import { usePrivacyMode } from '@/hooks/usePrivacyMode';
import { useIsMobile } from '@/hooks/use-mobile';

const Index = () => {
  const navigate = useNavigate();
  const { privacyMode, isPrivate, isDiscrete } = usePrivacyMode();
  const isMobile = useIsMobile();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showAdTest, setShowAdTest] = useState(false);
  const [userLanguage, setUserLanguage] = useState('fr');

  const {
    searchTerm,
    setSearchTerm,
    selectedCommune,
    setSelectedCommune,
    filters,
    setFilters,
    filteredHotels,
    executeSearch
  } = useHotelFiltering();

  // Vérifier si l'onboarding a été complété
  useEffect(() => {
    const hasCompletedOnboarding = localStorage.getItem('wotro_onboarding_completed');
    if (!hasCompletedOnboarding && !isPrivate) {
      setShowOnboarding(true);
    }
    
    // Afficher le panel de test publicitaire en développement
    if (process.env.NODE_ENV === 'development') {
      setShowAdTest(true);
    }
  }, [isPrivate]);

  const handleOnboardingComplete = (commune: string, isAnonymous: boolean, language: string) => {
    setSelectedCommune(commune);
    setUserLanguage(language);
    
    if (!isAnonymous && !isPrivate) {
      localStorage.setItem('wotro_onboarding_completed', 'true');
      localStorage.setItem('wotro_user_language', language);
    }
    setShowOnboarding(false);
  };

  const handleSearch = async () => {
    setIsLoading(true);
    // Simuler une recherche avec un délai
    await new Promise(resolve => setTimeout(resolve, 1000));
    executeSearch();
    setIsLoading(false);
  };

  const handleViewDetails = (hotelId: string) => {
    // Gestion de l'historique selon le mode de confidentialité
    if (privacyMode === 'normal') {
      // Mode normal : sauvegarder dans localStorage
      const viewed = JSON.parse(localStorage.getItem('wotro_viewed_hotels') || '[]');
      const hotel = mockHotels.find(h => h.id === hotelId);
      if (hotel && !viewed.find((h: Hotel) => h.id === hotelId)) {
        viewed.unshift(hotel);
        localStorage.setItem('wotro_viewed_hotels', JSON.stringify(viewed.slice(0, 10)));
      }
    } else if (privacyMode === 'discrete') {
      // Mode discret : sauvegarder dans sessionStorage
      const viewed = JSON.parse(sessionStorage.getItem('wotro_viewed_hotels') || '[]');
      const hotel = mockHotels.find(h => h.id === hotelId);
      if (hotel && !viewed.find((h: Hotel) => h.id === hotelId)) {
        viewed.unshift(hotel);
        sessionStorage.setItem('wotro_viewed_hotels', JSON.stringify(viewed.slice(0, 5)));
      }
    }
    // Mode privé : pas de sauvegarde
    
    navigate(`/hotel/${hotelId}`);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <ConnectionStatus />
      
      {showOnboarding && (
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      )}

      <Header />

      {/* Privacy Mode Selector - Only visible on desktop */}
      {!isMobile && (
        <div className="container mx-auto px-4 py-4">
          <PrivacyModeSelector />
        </div>
      )}

      <SearchSection
        searchTerm={searchTerm}
        selectedCommune={selectedCommune}
        onSearchChange={setSearchTerm}
        onCommuneChange={setSelectedCommune}
        onSearch={handleSearch}
      />

      <div className="container mx-auto px-4 py-8">
        {showAdTest && <AdTestPanel />}
      </div>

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
