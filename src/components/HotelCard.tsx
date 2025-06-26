
import { MapPin, Star, Shield, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Hotel } from '@/types/hotel';

interface HotelCardProps {
  hotel: Hotel;
  onViewDetails: (hotelId: string) => void;
}

const HotelCard = ({ hotel, onViewDetails }: HotelCardProps) => {
  return (
    <Card className="bg-gray-800 border-gray-700 hover:border-[#F6B800] transition-colors overflow-hidden">
      <CardHeader className="pb-3">
        <div className="aspect-video bg-gray-700 rounded-lg mb-3 overflow-hidden">
          <img 
            src={hotel.image} 
            alt={hotel.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop';
            }}
          />
        </div>
        <div className="flex items-start justify-between">
          <CardTitle className="text-[#FFF8F0] text-lg">{hotel.name}</CardTitle>
          {hotel.certified && (
            <Badge className="bg-[#F6B800] text-[#121212]">
              <Shield className="w-3 h-3 mr-1" />
              Certifié
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center text-gray-300">
            <MapPin className="w-4 h-4 mr-2" />
            {hotel.commune}
          </div>
          
          <div className="flex items-center text-gray-300">
            <Star className="w-4 h-4 mr-2 text-[#F6B800]" />
            {hotel.rating}/5
          </div>
          
          <div className="text-sm text-gray-400">
            <div>Heure: {hotel.pricePerHour.toLocaleString()} FCFA</div>
            <div>Nuit: {hotel.pricePerNight.toLocaleString()} FCFA</div>
          </div>
          
          <div className="flex flex-wrap gap-1">
            {hotel.amenities.slice(0, 2).map((amenity) => (
              <Badge key={amenity} variant="outline" className="text-xs border-gray-600 text-gray-300">
                {amenity}
              </Badge>
            ))}
          </div>
          
          <Button 
            className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
            onClick={() => onViewDetails(hotel.id)}
          >
            Voir détails
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default HotelCard;
