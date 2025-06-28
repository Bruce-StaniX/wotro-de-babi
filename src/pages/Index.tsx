
import { useState } from 'react';
import SearchSection from '@/components/SearchSection';
import HotelResultsSection from '@/components/HotelResultsSection';
import IndexLayout from '@/components/IndexLayout';
import OnboardingHotro from '@/components/OnboardingHotro';
import ErrorBoundary from '@/components/ErrorBoundary';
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
      <ErrorBoundary>
        <OnboardingHotro onComplete={completeOnboarding} />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <IndexLayout
        notifications={notifications}
        onRemoveNotification={removeNotification}
      >
        <ErrorBoundary>
          <SearchSection
            searchTerm={searchTerm}
            selectedCommune={selectedCommune}
            onSearchChange={setSearchTerm}
            onCommuneChange={setSelectedCommune}
            onSearch={handleSearch}
            isLoading={isLoading}
            totalResults={totalHotels}
          />
        </ErrorBoundary>

        <ErrorBoundary>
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
        </ErrorBoundary>
      </IndexLayout>
    </ErrorBoundary>
  );
};

export default Index;
