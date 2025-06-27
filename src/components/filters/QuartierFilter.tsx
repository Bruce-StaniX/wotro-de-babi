
import { Badge } from '@/components/ui/badge';
import { communes } from '@/data/mockData';

interface QuartierFilterProps {
  selectedQuartiers: string[];
  onQuartierChange: (quartiers: string[]) => void;
  onQuartierSelect?: (quartier: string) => void;
}

const QuartierFilter = ({ 
  selectedQuartiers, 
  onQuartierChange,
  onQuartierSelect 
}: QuartierFilterProps) => {
  const toggleQuartier = (quartier: string) => {
    const newQuartiers = selectedQuartiers.includes(quartier)
      ? selectedQuartiers.filter(q => q !== quartier)
      : [...selectedQuartiers, quartier];
    
    onQuartierChange(newQuartiers);
    
    // Si une fonction de sélection est fournie, l'appeler
    if (onQuartierSelect) {
      onQuartierSelect(quartier);
    }
    
    console.log('Quartier sélectionné/désélectionné:', quartier);
  };

  return (
    <div>
      <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
        Quartiers préférés
      </label>
      <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
        {communes.slice(0, 8).map((quartier) => (
          <Badge
            key={quartier}
            variant={selectedQuartiers.includes(quartier) ? "default" : "outline"}
            className={`cursor-pointer transition-all duration-200 ${
              selectedQuartiers.includes(quartier)
                ? 'bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90'
                : 'border-gray-600 text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => toggleQuartier(quartier)}
          >
            {quartier}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default QuartierFilter;
