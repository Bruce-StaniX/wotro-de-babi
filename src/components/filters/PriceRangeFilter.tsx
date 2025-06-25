
import { Slider } from '@/components/ui/slider';

interface PriceRangeFilterProps {
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
}

const PriceRangeFilter = ({ priceRange, onPriceRangeChange }: PriceRangeFilterProps) => {
  return (
    <div>
      <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
        Prix par nuit: {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()} FCFA
      </label>
      <Slider
        value={priceRange}
        onValueChange={(value) => onPriceRangeChange(value as [number, number])}
        max={50000}
        min={0}
        step={1000}
        className="w-full"
      />
    </div>
  );
};

export default PriceRangeFilter;
