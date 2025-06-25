
import { Badge } from '@/components/ui/badge';

interface DiscretionFilterProps {
  discretionLevel: string[];
  onDiscretionChange: (levels: string[]) => void;
}

const discretionLevels = [
  { value: 'high', label: 'Très discret' },
  { value: 'medium', label: 'Modérément discret' },
  { value: 'low', label: 'Standard' }
];

const DiscretionFilter = ({ discretionLevel, onDiscretionChange }: DiscretionFilterProps) => {
  const toggleDiscretion = (level: string) => {
    const newLevels = discretionLevel.includes(level)
      ? discretionLevel.filter(l => l !== level)
      : [...discretionLevel, level];
    onDiscretionChange(newLevels);
  };

  return (
    <div>
      <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
        Niveau de discrétion
      </label>
      <div className="flex flex-wrap gap-2">
        {discretionLevels.map((level) => (
          <Badge
            key={level.value}
            variant={discretionLevel.includes(level.value) ? "default" : "outline"}
            className={`cursor-pointer ${
              discretionLevel.includes(level.value)
                ? 'bg-[#F6B800] text-[#121212]'
                : 'border-gray-600 text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => toggleDiscretion(level.value)}
          >
            {level.label}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default DiscretionFilter;
