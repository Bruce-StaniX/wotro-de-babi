
import { useState } from 'react';
import SearchSection from '@/components/SearchSection';
import HotelResultsSection from '@/components/HotelResultsSection';
import IndexLayout from '@/components/IndexLayout';
import OnboardingHotro from '@/components/OnboardingHotro';
import { useHotelFiltering } from '@/hooks/useHotelFiltering';
import { useNotifications } from '@/hooks/useNotifications';
import { useSearchHandler } from '@/hooks/useSearchHandler';
import { useHotelNavigation } from '@/hooks/useHotelNavigation';
import { useOnboarding } from '@/hooks/useOnboarding';

const Index = () => {
  const [showFilters, setShowFilters] = useState(false);
  const { showOnboarding, completeOnboarding } = useOnboarding();

  const {
    searchTerm,
    setSearchTerm,
    selectedCommune,
    setSelectedCommune,
    filters,
    setFilters,
    filteredHotels,
    isLoading,
    error,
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

  const { handleSearch } = useSearchHandler({
    executeSearch,
    filteredHotels,
    searchTerm,
    selectedCommune,
    showSuccess,
    showError,
    showInfo
  });

  const { handleViewDetails } = useHotelNavigation({
    showError
  });

  // Show onboarding if needed
  if (showOnboarding) {
    return (
      <OnboardingHotro onComplete={completeOnboarding} />
    );
  }

  // Gestion d'erreur simple
  if (error) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#FFF8F0] flex items-center justify-center">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-red-400 mb-4">❌ Erreur</h1>
          <p className="text-gray-300 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-[#F6B800] text-black px-6 py-3 rounded hover:bg-[#F6B800]/90"
          >
            Recharger la page
          </button>
        </div>
      </div>
    );
  }

  return (
    <IndexLayout
      notifications={notifications}
      onRemoveNotification={removeNotification}
    >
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
        error={error}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
        onFiltersChange={setFilters}
        onViewDetails={handleViewDetails}
      />
    </IndexLayout>
  );
};

export default Index;
