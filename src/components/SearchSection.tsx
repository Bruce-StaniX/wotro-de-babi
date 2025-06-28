
import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { communes } from '@/data/mockData';
import { useState, useEffect, useCallback } from 'react';

interface SearchSectionProps {
  searchTerm: string;
  selectedCommune: string;
  onSearchChange: (term: string) => void;
  onCommuneChange: (commune: string) => void;
  onSearch: () => Promise<void>;
  isLoading?: boolean;
  totalResults?: number;
}

const SearchSection = ({ 
  searchTerm, 
  selectedCommune, 
  onSearchChange, 
  onCommuneChange, 
  onSearch,
  isLoading = false,
  totalResults = 0
}: SearchSectionProps) => {
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSearch();
      setShowSuggestions(false);
    }
  };

  const handleCommuneSelect = useCallback((commune: string) => {
    console.log('🏘️ Commune sélectionnée:', commune || 'Toutes les communes');
    onCommuneChange(commune);
    // Déclencher la recherche après un court délai
    setTimeout(() => onSearch(), 100);
  }, [onCommuneChange, onSearch]);

  const handleSearchClick = useCallback(async () => {
    try {
      console.log('🔍 Démarrage de la recherche...');
      setShowSuggestions(false);
      await onSearch();
    } catch (error) {
      console.error('❌ Erreur lors du clic recherche:', error);
    }
  }, [onSearch]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onSearchChange(value);
    setShowSuggestions(false);
  }, [onSearchChange]);

  const handleInputFocus = useCallback(() => {
    // Ne plus gérer l'autocomplétion pour éviter les conflits
    setShowSuggestions(false);
  }, []);

  return (
    <section className="px-4 py-6 bg-gradient-to-b from-[#121212] to-gray-900 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-[#F6B800] to-orange-500 bg-clip-text text-transparent">
            Trouvez votre lieu discret
          </h2>
          <p className="text-gray-300">Réservation simple et confidentielle en Côte d'Ivoire</p>
          {totalResults > 0 && (
            <p className="text-[#F6B800] text-sm mt-2">
              ✨ {totalResults} établissement{totalResults !== 1 ? 's' : ''} disponible{totalResults !== 1 ? 's' : ''}
            </p>
          )}
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Rechercher un établissement, équipement..."
                value={searchTerm}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                onFocus={handleInputFocus}
                className="bg-gray-800 border-gray-700 text-[#FFF8F0] placeholder-gray-400 pl-10 h-12 text-base transition-all duration-200 focus:ring-2 focus:ring-[#F6B800] focus:border-[#F6B800]"
                disabled={isLoading}
              />
              {isLoading && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#F6B800]"></div>
                </div>
              )}
            </div>
          </div>
          
          <div className="relative">
            <select
              value={selectedCommune}
              onChange={(e) => handleCommuneSelect(e.target.value)}
              className="appearance-none px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-[#FFF8F0] focus:ring-2 focus:ring-[#F6B800] focus:border-[#F6B800] transition-all duration-200 min-w-[220px] h-12 cursor-pointer"
              disabled={isLoading}
            >
              <option value="">🌍 Toutes les communes</option>
              {communes.map(commune => (
                <option key={commune} value={commune}>
                  📍 {commune}
                </option>
              ))}
            </select>
          </div>
          
          <Button 
            className="bg-gradient-to-r from-[#F6B800] to-orange-500 text-[#121212] hover:from-[#F6B800]/90 hover:to-orange-500/90 transition-all duration-300 h-12 px-8 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            onClick={handleSearchClick}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#121212]"></div>
                <span>Recherche...</span>
              </div>
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" />
                Rechercher
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;
