
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { communes } from '@/data/mockData';

interface SearchSectionProps {
  searchTerm: string;
  selectedCommune: string;
  onSearchChange: (term: string) => void;
  onCommuneChange: (commune: string) => void;
  onSearch: () => void;
}

const SearchSection = ({ 
  searchTerm, 
  selectedCommune, 
  onSearchChange, 
  onCommuneChange, 
  onSearch 
}: SearchSectionProps) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <section className="px-4 py-6 bg-gradient-to-b from-[#121212] to-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Trouvez votre lieu discret</h2>
          <p className="text-gray-300">Réservation simple et confidentielle en Côte d'Ivoire</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
          <div className="flex-1">
            <Input
              placeholder="Rechercher un établissement..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyPress={handleKeyPress}
              className="bg-gray-800 border-gray-700 text-[#FFF8F0] placeholder-gray-400"
            />
          </div>
          <select
            value={selectedCommune}
            onChange={(e) => onCommuneChange(e.target.value)}
            className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-[#FFF8F0]"
          >
            <option value="">Toutes les communes</option>
            {communes.map(commune => (
              <option key={commune} value={commune}>{commune}</option>
            ))}
          </select>
          <Button 
            className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
            onClick={onSearch}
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
