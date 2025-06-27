
import { Badge } from '@/components/ui/badge';

interface AmbianceFilterProps {
  selectedAmbiances: string[];
  onAmbianceChange: (ambiances: string[]) => void;
}

const ambianceOptions = [
  { value: 'romantique', label: 'Romantique', color: 'bg-pink-600' },
  { value: 'moderne', label: 'Moderne', color: 'bg-blue-600' },
  { value: 'luxe', label: 'Luxe', color: 'bg-purple-600' },
  { value: 'cosy', label: 'Cosy', color: 'bg-orange-600' },
  { value: 'minimaliste', label: 'Minimaliste', color: 'bg-gray-600' },
  { value: 'bohème', label: 'Bohème', color: 'bg-green-600' }
];

const AmbianceFilter = ({ selectedAmbiances, onAmbianceChange }: AmbianceFilterProps) => {
  const toggleAmbiance = (ambiance: string) => {
    const newAmbiances = selectedAmbiances.includes(ambiance)
      ? selectedAmbiances.filter(a => a !== ambiance)
      : [...selectedAmbiances, ambiance];
    onAmbianceChange(newAmbiances);
  };

  return (
    <div>
      <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
        Ambiance recherchée
      </label>
      <div className="flex flex-wrap gap-2">
        {ambianceOptions.map((ambiance) => (
          <Badge
            key={ambiance.value}
            variant={selectedAmbiances.includes(ambiance.value) ? "default" : "outline"}
            className={`cursor-pointer transition-all duration-200 ${
              selectedAmbiances.includes(ambiance.value)
                ? `${ambiance.color} text-white hover:opacity-80`
                : 'border-gray-600 text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => toggleAmbiance(ambiance.value)}
          >
            {ambiance.label}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default AmbianceFilter;
