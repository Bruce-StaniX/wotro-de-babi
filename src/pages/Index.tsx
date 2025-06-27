
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockHotels } from '@/data/mockData';
import { Hotel } from '@/types/hotel';
import Header from '@/components/Header';
import SearchSection from '@/components/SearchSection';
import HotelResultsSection from '@/components/HotelResultsSection';
import Footer from '@/components/Footer';
import OnboardingFlow from '@/components/OnboardingFlow';
import PrivacyModeSelector from '@/components/PrivacyModeSelector';
import ConnectionStatus from '@/components/ConnectionStatus';
import { useHotelFiltering } from '@/hooks/useHotelFiltering';
import { usePrivacyMode } from '@/hooks/usePrivacyMode';
import { useIsMobile } from '@/hooks/use-mobile';

const Index = () => {
  const navigate = useNavigate();
  const { privacyMode, isPrivate, isDiscrete } = usePrivacyMode();
  const isMobile = useIsMobile();
  const [showOnboarding, setShowOnboarding] = useState(true); // Force l'affichage pour test
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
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

  useEffect(() => {
    // Temporairement désactivé pour permettre de tester l'onboarding
    // Check for saved language preference first
    const savedLanguage = localStorage.getItem('wotro_user_language') || 
                         sessionStorage.getItem('wotro_user_language') || 
                         'fr';
    setUserLanguage(savedLanguage);

    // Force l'affichage de l'onboarding pour test
    // const hasCompletedOnboarding = localStorage.getItem('wotro_onboarding_completed') || 
    //                               sessionStorage.getItem('wotro_onboarding_completed');
    
    // if (!hasCompletedOnboarding && !isPrivate) {
    //   setShowOnboarding(true);
    // }
  }, [isPrivate]);

  const handleOnboardingComplete = (commune: string, isAnonymous: boolean, language: string) => {
    setSelectedCommune(commune);
    setUserLanguage(language);
    
    // Save preferences based on anonymous mode
    if (!isAnonymous && !isPrivate) {
      localStorage.setItem('wotro_onboarding_completed', 'true');
      localStorage.setItem('wotro_user_language', language);
      localStorage.setItem('wotro_user_commune', commune);
    } else {
      sessionStorage.setItem('wotro_onboarding_completed', 'true');
      sessionStorage.setItem('wotro_user_language', language);
      sessionStorage.setItem('wotro_user_commune', commune);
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
    console.log('Navigation vers les détails de l\'hôtel:', hotelId);
    
    // Gestion de l'historique selon le mode de confidentialité
    if (privacyMode === 'normal') {
      // Mode normal : sauvegarder dans localStorage
      const viewed = JSON.parse(localStorage.getItem('wotro_viewed_hotels') || '[]');
      const hotel = mockHotels.find(h => h.id === hotelId);
      if (hotel && !viewed.find((h: Hotel) => h.id === hotelId)) {
        viewed.unshift(hotel);
        localStorage.setItem('wotro_viewed_hotels', JSON.stringify(viewed.slice(0, 10)));
        console.log('Hôtel ajouté à l\'historique (localStorage):', hotel.name);
      }
    } else if (privacyMode === 'discrete') {
      // Mode discret : sauvegarder dans sessionStorage
      const viewed = JSON.parse(sessionStorage.getItem('wotro_viewed_hotels') || '[]');
      const hotel = mockHotels.find(h => h.id === hotelId);
      if (hotel && !viewed.find((h: Hotel) => h.id === hotelId)) {
        viewed.unshift(hotel);
        sessionStorage.setItem('wotro_viewed_hotels', JSON.stringify(viewed.slice(0, 5)));
        console.log('Hôtel ajouté à l\'historique (sessionStorage):', hotel.name);
      }
    }
    // Mode privé : pas de sauvegarde
    
    console.log('Navigation en cours vers:', `/hotel/${hotelId}`);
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
