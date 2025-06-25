
import { Hotel } from '@/types/hotel';
import HotelCard from './HotelCard';

interface HotelGridProps {
  hotels: Hotel[];
  onViewDetails: (hotelId: string) => void;
}

const HotelGrid = ({ hotels, onViewDetails }: HotelGridProps) => {
  if (hotels.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg">Aucun établissement trouvé</p>
        <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {hotels.map((hotel) => (
        <HotelCard 
          key={hotel.id} 
          hotel={hotel} 
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
};

export default HotelGrid;
