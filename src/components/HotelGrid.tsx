
import React from 'react';
import { Hotel } from '@/types/hotel';
import HotelCard from './HotelCard';
import AdSlot from './ads/AdSlot';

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
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel, index) => (
          <React.Fragment key={hotel.id}>
            <HotelCard 
              hotel={hotel} 
              onViewDetails={onViewDetails}
            />
            {/* Insérer une pub tous les 6 hôtels */}
            {(index + 1) % 6 === 0 && (
              <div className="col-span-full">
                <AdSlot 
                  slot="banner" 
                  className="my-4"
                  onAdFailed={(error) => console.log('Banner ad failed:', error)}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default HotelGrid;
