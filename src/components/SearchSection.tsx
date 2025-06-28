'use client';

import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { communes } from '@/data/mockData';
import { useState, useCallback, useEffect } from 'react';
import { useTypesenseSearch } from '@/hooks/useTypesenseSearch';
import TypesenseStatus from './TypesenseStatus';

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
  totalResults = 0,
}: SearchSectionProps) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<Array<{ name: string; commune: string }>>([]);
  const { autocomplete } = useTypesenseSearch();

  // Handle autocomplete
  useEffect(() => {
    if (searchTerm.length >= 2) {
      const timer = setTimeout(async () => {
        try {
          const results = await autocomplete(searchTerm);
          setSuggestions(results);
          setShowSuggestions(results.length > 0);
        } catch (error) {
          console.error('Autocomplete error:', error);
        }
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchTerm, autocomplete]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onSearchChange(e.target.value);
    },
    [onSearchChange]
  );

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onSearch().catch(() => {});
        setShowSuggestions(false);
      }
    },
    [onSearch]
  );

  const handleCommuneSelect = useCallback(
    (value: string) => {
      onCommuneChange(value);
      setTimeout(() => {
        onSearch().catch(() => {});
      }, 100);
    },
    [onCommuneChange, onSearch]
  );

  const handleSearchClick = useCallback(() => {
    setShowSuggestions(false);
    onSearch().catch(() => {});
  }, [onSearch]);

  const handleSuggestionClick = useCallback((suggestion: { name: string; commune: string }) => {
    onSearchChange(suggestion.name);
    setShowSuggestions(false);
    setTimeout(() => {
      onSearch().catch(() => {});
    }, 100);
  }, [onSearchChange, onSearch]);

  return (
    <section className="px-4 py-6 bg-gradient-to-b from-[#121212] to-gray-900 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-[#F6B800] to-orange-500 bg-clip-text text-transparent">
            Trouvez votre lieu discret
          </h2>
          <p className="text-gray-300">Réservation simple et confidentielle en Côte d'Ivoire</p>
          <div className="flex items-center justify-center gap-4 mt-4">
            {totalResults > 0 && (
              <p className="text-[#F6B800] text-sm">
                ✨ {totalResults} établissement{totalResults !== 1 ? 's' : ''} disponible{totalResults !== 1 ? 's' : ''}
              </p>
            )}
            <TypesenseStatus />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
          {/* Input recherche avec autocomplete */}
          <div className="flex-1 relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Rechercher un établissement, équipement..."
                value={searchTerm}
                onChange={handleInputChange}
                onKeyDown={handleKeyPress}
                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="bg-gray-800 border-gray-700 text-[#FFF8F0] placeholder-gray-400 pl-10 h-12 text-base focus:ring-2 focus:ring-[#F6B800] focus:border-[#F6B800]"
                disabled={isLoading}
              />
              {isLoading && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#F6B800]"></div>
                </div>
              )}
            </div>
            
            {/* Suggestions dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                {suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="px-4 py-3 hover:bg-gray-700 cursor-pointer border-b border-gray-700 last:border-b-0"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <div className="text-[#FFF8F0] font-medium">{suggestion.name}</div>
                    <div className="text-gray-400 text-sm">{suggestion.commune}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Select commune */}
          <div>
            <select
              value={selectedCommune}
              onChange={(e) => handleCommuneSelect(e.target.value)}
              className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-[#FFF8F0] focus:ring-2 focus:ring-[#F6B800] focus:border-[#F6B800] min-w-[220px] h-12"
              disabled={isLoading}
            >
              <option value="">🌍 Toutes les communes</option>
              {communes.map((commune) => (
                <option key={commune} value={commune}>
                  📍 {commune}
                </option>
              ))}
            </select>
          </div>

          {/* Bouton de recherche */}
          <Button
            className="bg-gradient-to-r from-[#F6B800] to-orange-500 text-[#121212] hover:from-[#F6B800]/90 hover:to-orange-500/90 h-12 px-8 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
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
