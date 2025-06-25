
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface RatingFilterProps {
  minRating: number;
  onRatingChange: (rating: number) => void;
}

const RatingFilter = ({ minRating, onRatingChange }: RatingFilterProps) => {
  return (
    <div>
      <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
        Note minimale
      </label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((rating) => (
          <Button
            key={rating}
            variant="ghost"
            size="sm"
            onClick={() => onRatingChange(rating === minRating ? 0 : rating)}
            className={`p-1 ${rating <= minRating ? 'text-[#F6B800]' : 'text-gray-400'}`}
          >
            <Star className="w-4 h-4" fill={rating <= minRating ? 'currentColor' : 'none'} />
          </Button>
        ))}
      </div>
    </div>
  );
};

export default RatingFilter;
