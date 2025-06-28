
import { useCallback } from 'react';
import { Hotel } from '@/types/hotel';

interface UseSearchHandlerProps {
  executeSearch: () => Promise<void>;
  filteredHotels: Hotel[];
  searchTerm: string;
  selectedCommune: string;
  showSuccess: (title: string, message?: string, duration?: number) => string;
  showError: (title: string, message?: string, duration?: number) => string;
  showInfo: (title: string, message?: string, duration?: number) => string;
}

export const useSearchHandler = ({
  executeSearch,
  filteredHotels,
  searchTerm,
  selectedCommune,
  showSuccess,
  showError,
  showInfo
}: UseSearchHandlerProps) => {
  const handleSearch = useCallback(async (): Promise<void> => {
    try {
      await executeSearch();

      if (filteredHotels.length === 0 && (searchTerm || selectedCommune)) {
        showInfo('Aucun résultat', 'Essayez de modifier vos critères de recherche', 4000);
      } else if (filteredHotels.length > 0) {
        showSuccess(
          `${filteredHotels.length} établissement${filteredHotels.length > 1 ? 's' : ''} trouvé${filteredHotels.length > 1 ? 's' : ''}`,
          undefined,
          3000
        );
      }

      return; // ✅ explicit return
    } catch (error) {
      console.error('SearchHandler - Erreur lors de la recherche:', error);
      showError('Erreur de recherche', 'Impossible d\'effectuer la recherche');

      return; // ✅ explicit return in catch
    }
  }, [
    executeSearch,
    filteredHotels.length,
    searchTerm,
    selectedCommune,
    showSuccess,
    showError,
    showInfo
  ]);

  return { handleSearch };
};
