
import React, { useState } from 'react';
import GoogleMap from './GoogleMap';
import { Hotel } from '@/types/hotel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, Shield } from 'lucide-react';

interface HotelMapViewProps {
  hotels: Hotel[];
  onViewDetails: (hotelId: string) => void;
}

const HotelMapView: React.FC<HotelMapViewProps> = ({ hotels, onViewDetails }) => {
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  const handleHotelClick = (hotel: Hotel) => {
    setSelectedHotel(hotel);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Carte */}
        <div className="lg:col-span-2">
          <GoogleMap
            hotels={hotels}
            height="500px"
            onHotelClick={handleHotelClick}
          />
        </div>

        {/* Panneau d'informations */}
        <div className="space-y-4">
          <div className="text-sm text-gray-400">
            {hotels.length} établissement{hotels.length !== 1 ? 's' : ''} sur la carte
          </div>

          {selectedHotel && (
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-[#F6B800] text-lg">
                      {selectedHotel.name}
                    </CardTitle>
                    <div className="flex items-center text-gray-400 text-sm mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      {selectedHotel.commune}
                    </div>
                  </div>
                  {selectedHotel.certified && (
                    <Badge className="bg-[#F6B800] text-[#121212]">
                      <Shield className="w-3 h-3 mr-1" />
                      Certifié
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="aspect-video bg-gray-700 rounded overflow-hidden">
                  <img 
                    src={selectedHotel.image} 
                    alt={selectedHotel.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop';
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-[#F6B800] mr-1" />
                    <span className="text-sm">{selectedHotel.rating}/5</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">À partir de</p>
                    <p className="text-[#F6B800] font-semibold text-sm">
                      {selectedHotel.pricePerHour.toLocaleString()} FCFA/h
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {selectedHotel.amenities.slice(0, 3).map((amenity) => (
                    <Badge key={amenity} variant="outline" className="text-xs border-gray-600">
                      {amenity}
                    </Badge>
                  ))}
                  {selectedHotel.amenities.length > 3 && (
                    <Badge variant="outline" className="text-xs border-gray-600">
                      +{selectedHotel.amenities.length - 3}
                    </Badge>
                  )}
                </div>

                <Button
                  onClick={() => onViewDetails(selectedHotel.id)}
                  className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                >
                  Voir les détails
                </Button>
              </CardContent>
            </Card>
          )}

          {!selectedHotel && (
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6 text-center">
                <MapPin className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                <p className="text-gray-400 text-sm">
                  Cliquez sur un marqueur pour voir les détails de l'établissement
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default HotelMapView;
