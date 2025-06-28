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
import NotificationSystem from '@/components/NotificationSystem';
import { useHotelFiltering } from '@/hooks/useHotelFiltering';
import { usePrivacyMode } from '@/hooks/usePrivacyMode';
import { useNotifications } from '@/hooks/useNotifications';
import { useIsMobile } from '@/hooks/use-mobile';

const Index = () => {
  const navigate = useNavigate();
  const { privacyMode, isPrivate, isDiscrete } = usePrivacyMode();
  const isMobile = useIsMobile();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [userLanguage, setUserLanguage] = useState('fr');

  const {
    searchTerm,
    setSearchTerm,
    selectedCommune,
    setSelectedCommune,
    filters,
    setFilters,
    filteredHotels,
    isLoading,
    executeSearch,
    totalHotels
  } = useHotelFiltering();

  const {
    notifications,
    removeNotification,
    showSuccess,
    showError,
    showInfo
  } = useNotifications();

  useEffect(() => {
    try {
      // Check for saved language preference first with better error handling
      const savedLanguage = localStorage.getItem('wotro_user_language') || 
                           sessionStorage.getItem('wotro_user_language') || 
                           'fr';
      
      // Validate language
      const supportedLanguages = ['fr', 'nouchi'];
      if (supportedLanguages.includes(savedLanguage)) {
        setUserLanguage(savedLanguage);
      } else {
        setUserLanguage('fr');
      }

      // Check onboarding status with improved logic
      const hasCompletedOnboarding = localStorage.getItem('wotro_onboarding_completed') || 
                                    sessionStorage.getItem('wotro_onboarding_completed');
      
      // Also check if we have essential data (commune) saved
      const savedCommune = localStorage.getItem('wotro_user_commune') || 
                          sessionStorage.getItem('wotro_user_commune');
      
      // Show onboarding if not completed OR if essential data is missing (unless in private mode)
      if ((!hasCompletedOnboarding || !savedCommune) && !isPrivate) {
        console.log('Index - Affichage de l\'onboarding:', { hasCompletedOnboarding, savedCommune, isPrivate });
        setShowOnboarding(true);
      } else if (savedCommune) {
        // Pre-populate commune if available
        setSelectedCommune(savedCommune);
        showInfo('Bienvenue !', `Commune présélectionnée: ${savedCommune}`, 3000);
      }
    } catch (error) {
      console.error('Index - Erreur lors de l\'initialisation:', error);
      showError('Erreur d\'initialisation', 'Certaines préférences n\'ont pas pu être chargées');
      // Fallback to default values
      setUserLanguage('fr');
      if (!isPrivate) {
        setShowOnboarding(true);
      }
    }
  }, [isPrivate, setSelectedCommune, showInfo, showError]);

  const handleOnboardingComplete = (commune: string, isAnonymous: boolean, language: string) => {
    console.log('Index - Onboarding terminé:', { commune, isAnonymous, language });
    
    try {
      // Validate inputs
      if (!commune || !commune.trim()) {
        console.error('Index - Commune invalide:', commune);
        showError('Erreur', 'Veuillez sélectionner une commune valide');
        return;
      }
      
      if (!language || !['fr', 'nouchi'].includes(language)) {
        console.error('Index - Langue invalide:', language);
        language = 'fr'; // Fallback
      }
      
      setSelectedCommune(commune.trim());
      setUserLanguage(language);
      
      // Save preferences based on anonymous mode with error handling
      const storageType = isAnonymous ? sessionStorage : localStorage;
      const otherStorageType = isAnonymous ? localStorage : sessionStorage;
      
      // Save all preferences
      storageType.setItem('wotro_onboarding_completed', 'true');
      storageType.setItem('wotro_user_language', language);
      storageType.setItem('wotro_user_commune', commune.trim());
      storageType.setItem('wotro_anonymous_mode', String(isAnonymous));
      
      // Clear conflicting data from other storage
      otherStorageType.removeItem('wotro_onboarding_completed');
      otherStorageType.removeItem('wotro_user_language');
      otherStorageType.removeItem('wotro_user_commune');
      otherStorageType.removeItem('wotro_anonymous_mode');
      
      console.log('Index - Préférences sauvegardées dans:', isAnonymous ? 'sessionStorage' : 'localStorage');
      
      setShowOnboarding(false);
      
      showSuccess(
        'Configuration terminée !', 
        `Préférences sauvegardées pour ${commune}`,
        4000
      );
    } catch (error) {
      console.error('Index - Erreur lors de la finalisation de l\'onboarding:', error);
      showError('Erreur de sauvegarde', 'Les préférences n\'ont pas pu être sauvegardées');
      // Still hide onboarding to avoid blocking the user
      setShowOnboarding(false);
    }
  };

  const handleSearch = async () => {
    try {
      await executeSearch();
      
      if (filteredHotels.length === 0 && (searchTerm || selectedCommune)) {
        showInfo(
          'Aucun résultat',
          'Essayez de modifier vos critères de recherche',
          4000
        );
      } else if (filteredHotels.length > 0) {
        showSuccess(
          `${filteredHotels.length} établissement${filteredHotels.length > 1 ? 's' : ''} trouvé${filteredHotels.length > 1 ? 's' : ''}`,
          undefined,
          3000
        );
      }
    } catch (error) {
      console.error('Index - Erreur lors de la recherche:', error);
      showError('Erreur de recherche', 'Impossible d\'effectuer la recherche');
    }
  };

  const handleViewDetails = (hotelId: string) => {
    console.log('Navigation vers les détails de l\'hôtel:', hotelId);
    
    try {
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
    } catch (error) {
      console.error('Index - Erreur lors de la navigation:', error);
      showError('Erreur de navigation', 'Impossible d\'accéder aux détails');
      // Still navigate even if history saving fails
      navigate(`/hotel/${hotelId}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0] relative">
      <ConnectionStatus />
      
      {/* Système de notifications */}
      <NotificationSystem 
        notifications={notifications}
        onRemove={removeNotification}
      />
      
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
        isLoading={isLoading}
        totalResults={totalHotels}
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
