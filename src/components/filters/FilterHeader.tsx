
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CardHeader, CardTitle } from '@/components/ui/card';

interface FilterHeaderProps {
  onClearFilters: () => void;
  onToggle?: () => void;
  isMobile?: boolean;
}

const FilterHeader = ({ onClearFilters, onToggle, isMobile = false }: FilterHeaderProps) => {
  return (
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-[#FFF8F0] text-lg">Filtres</CardTitle>
      <div className="flex gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearFilters}
          className="text-gray-400 hover:text-[#FFF8F0]"
        >
          Effacer
        </Button>
        {isMobile && onToggle && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="text-gray-400 hover:text-[#FFF8F0]"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    </CardHeader>
  );
};

export default FilterHeader;
