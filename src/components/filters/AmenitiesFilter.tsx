
import { Badge } from '@/components/ui/badge';

interface AmenitiesFilterProps {
  amenities: string[];
  onAmenitiesChange: (amenities: string[]) => void;
}

const amenitiesList = ['WiFi', 'Climatisation', 'Parking', 'Parking discret', 'Room service'];

const AmenitiesFilter = ({ amenities, onAmenitiesChange }: AmenitiesFilterProps) => {
  const toggleAmenity = (amenity: string) => {
    const newAmenities = amenities.includes(amenity)
      ? amenities.filter(a => a !== amenity)
      : [...amenities, amenity];
    onAmenitiesChange(newAmenities);
  };

  return (
    <div>
      <label className="text-sm font-medium text-[#FFF8F0] mb-3 block">
        Équipements
      </label>
      <div className="flex flex-wrap gap-2">
        {amenitiesList.map((amenity) => (
          <Badge
            key={amenity}
            variant={amenities.includes(amenity) ? "default" : "outline"}
            className={`cursor-pointer ${
              amenities.includes(amenity)
                ? 'bg-[#F6B800] text-[#121212]'
                : 'border-gray-600 text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => toggleAmenity(amenity)}
          >
            {amenity}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default AmenitiesFilter;
