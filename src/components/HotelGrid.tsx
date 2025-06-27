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
      {/* Publicité en haut de la liste */}
      <div className="w-full">
        <AdSlot 
          slot="banner" 
          className="mb-6"
          onAdFailed={(error) => console.log('Top banner ad failed:', error)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel, index) => (
          <div key={hotel.id}>
            <HotelCard 
              hotel={hotel} 
              onViewDetails={onViewDetails}
            />
            {/* Insérer une pub tous les 3 hôtels pour plus de visibilité */}
            {(index + 1) % 3 === 0 && (
              <div className="col-span-full">
                <AdSlot 
                  slot="banner" 
                  className="my-6"
                  onAdFailed={(error) => console.log('Inline banner ad failed:', error)}
                />
              </div>
            )}
            {/* Publicité récompensée tous les 8 hôtels */}
            {(index + 1) % 8 === 0 && (
              <div className="col-span-full">
                <div className="bg-gradient-to-r from-[#F6B800] to-orange-500 rounded-lg p-4 my-6 text-center">
                  <h3 className="text-black font-bold mb-2">🎁 Gagnez des points bonus !</h3>
                  <p className="text-black/80 text-sm mb-3">
                    Regardez cette courte publicité pour débloquer des réductions exclusives
                  </p>
                  <AdSlot 
                    slot="rewarded"
                    autoShow={false}
                    onRewardEarned={(reward) => {
                      console.log('Récompense gagnée:', reward);
                      // Ici vous pouvez ajouter la logique pour donner la récompense à l'utilisateur
                      alert(`🎉 Félicitations ! Vous avez gagné ${reward.amount} ${reward.type}`);
                    }}
                  />
                </div>
              </div>
            )}
            {/* Publicité native tous les 6 hôtels avec image */}
            {(index + 1) % 6 === 0 && (
              <div className="col-span-full">
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 my-4 relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop&auto=format"
                    alt="Publicité native"
                    className="absolute inset-0 w-full h-full object-cover opacity-10"
                  />
                  <div className="relative z-10">
                    <div className="text-xs text-gray-500 mb-2">Publicité</div>
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#F6B800] to-orange-500 rounded-lg flex items-center justify-center">
                        <span className="text-black font-bold text-xs">💻</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold mb-1">Solutions Technologiques</h3>
                        <p className="text-gray-300 text-sm">Découvrez nos équipements high-tech pour améliorer votre expérience</p>
                        <button className="mt-2 bg-[#F6B800] text-black px-3 py-1 rounded text-sm hover:bg-[#F6B800]/90">
                          En savoir plus
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Publicité en bas de la liste */}
      <div className="w-full">
        <AdSlot 
          slot="banner" 
          className="mt-6"
          onAdFailed={(error) => console.log('Bottom banner ad failed:', error)}
        />
      </div>
    </div>
  );
};

export default HotelGrid;
