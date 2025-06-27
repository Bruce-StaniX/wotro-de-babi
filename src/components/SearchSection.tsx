
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { communes } from '@/data/mockData';
import { useState, useEffect } from 'react';
import { useHotelSearch } from '@/hooks/useHotelSearch';

interface SearchSectionProps {
  searchTerm: string;
  selectedCommune: string;
  onSearchChange: (term: string) => void;
  onCommuneChange: (commune: string) => void;
  onSearch: () => void;
  onResults?: (hotels: any[]) => void;
}

const SearchSection = ({ 
  searchTerm, 
  selectedCommune, 
  onSearchChange, 
  onCommuneChange, 
  onSearch,
  onResults 
}: SearchSectionProps) => {
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { autocomplete } = useHotelSearch();

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
      setShowSuggestions(false);
    }
  };

  const handleCommuneSelect = (commune: string) => {
    console.log('Commune sélectionnée:', commune);
    onCommuneChange(commune);
    // Déclencher automatiquement la recherche après sélection
    setTimeout(() => {
      onSearch();
    }, 100);
  };

  // Autocomplétion avec Typesense
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchTerm.length > 2) {
        try {
          const results = await autocomplete(searchTerm);
          setSuggestions(results);
          setShowSuggestions(true);
        } catch (error) {
          console.error('Erreur autocomplétion:', error);
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm, autocomplete]);

  const handleSuggestionClick = (suggestion: any) => {
    onSearchChange(suggestion.name);
    setShowSuggestions(false);
    onSearch();
  };

  return (
    <section className="px-4 py-6 bg-gradient-to-b from-[#121212] to-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Trouvez votre lieu discret</h2>
          <p className="text-gray-300">Réservation simple et confidentielle en Côte d'Ivoire</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <Input
              placeholder="Rechercher un établissement..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyPress={handleKeyPress}
              onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
              className="bg-gray-800 border-gray-700 text-[#FFF8F0] placeholder-gray-400"
            />
            
            {/* Suggestions d'autocomplétion */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-gray-800 border border-gray-700 rounded-md shadow-lg">
                {suggestions.slice(0, 5).map((suggestion, index) => (
                  <div
                    key={`${suggestion.id}-${index}`}
                    className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-[#FFF8F0]"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <div className="font-medium">{suggestion.name}</div>
                    {suggestion.commune && (
                      <div className="text-sm text-gray-400">{suggestion.commune}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <select
            value={selectedCommune}
            onChange={(e) => handleCommuneSelect(e.target.value)}
            className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-[#FFF8F0] focus:ring-2 focus:ring-[#F6B800] focus:border-[#F6B800] transition-colors"
          >
            <option value="">Toutes les communes</option>
            {communes.map(commune => (
              <option key={commune} value={commune}>{commune}</option>
            ))}
          </select>
          
          <Button 
            className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
            onClick={() => {
              onSearch();
              setShowSuggestions(false);
            }}
          >
            <Search className="w-4 h-4 mr-2" />
            Rechercher
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;
