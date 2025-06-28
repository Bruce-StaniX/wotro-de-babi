import { MapPin, Star, Shield, Heart, Clock, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Hotel } from '@/types/hotel';
import StarRating from './StarRating';

interface HotelCardProps {
  hotel: Hotel;
  onViewDetails: (hotelId: string) => void;
}

const HotelCard = ({ hotel, onViewDetails }: HotelCardProps) => {
  const getDiscretionColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-green-600';
      case 'medium': return 'bg-yellow-600';
      case 'low': return 'bg-gray-600';
      default: return 'bg-gray-600';
    }
  };

  const getDiscretionLabel = (level: string) => {
    switch (level) {
      case 'high': return 'Très discret';
      case 'medium': return 'Modérément discret';
      case 'low': return 'Standard';
      default: return 'Standard';
    }
  };

  const handleViewDetailsClick = () => {
    console.log('Clic sur "Voir détails" pour l\'hôtel:', hotel.id, hotel.name);
    onViewDetails(hotel.id);
  };

  return (
    <Card className="bg-gray-800 border-gray-700 hover:border-[#F6B800] transition-all duration-300 overflow-hidden group">
      <CardHeader className="pb-3">
        <div className="aspect-video bg-gray-700 rounded-lg mb-3 overflow-hidden relative">
          <img 
            src={hotel.image} 
            alt={hotel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop';
            }}
          />
          {/* Overlay avec niveau de discrétion */}
          <div className="absolute top-2 left-2">
            <Badge className={`${getDiscretionColor(hotel.discretion)} text-white text-xs`}>
              {getDiscretionLabel(hotel.discretion)}
            </Badge>
          </div>
          {/* Badge Certifié en overlay */}
          {hotel.certified && (
            <div className="absolute top-2 right-2">
              <Badge className="bg-[#F6B800] text-[#121212]">
                <Shield className="w-3 h-3 mr-1" />
                Certifié Hotro
              </Badge>
            </div>
          )}
        </div>
        <div className="flex items-start justify-between">
          <CardTitle className="text-[#FFF8F0] text-lg group-hover:text-[#F6B800] transition-colors">
            {hotel.name}
          </CardTitle>
        </div>
        
        {/* Système de notation intégré dans la carte */}
        <div className="mt-2">
          <StarRating 
            hotelId={hotel.id} 
            hotelName={hotel.name}
            showForm={false}
            size="sm"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center text-gray-300">
            <MapPin className="w-4 h-4 mr-2" />
            <span className="text-sm">{hotel.commune}</span>
          </div>
          
          {/* Tarifs avec icônes */}
          <div className="bg-gray-700/50 p-3 rounded-lg">
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center text-gray-400 text-xs">
                <Clock className="w-3 h-3 mr-1" />
                À l'heure
              </div>
              <span className="text-[#F6B800] font-semibold">{hotel.pricePerHour.toLocaleString()} FCFA</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center text-gray-400 text-xs">
                <Users className="w-3 h-3 mr-1" />
                Nuit complète
              </div>
              <span className="text-[#F6B800] font-semibold">{hotel.pricePerNight.toLocaleString()} FCFA</span>
            </div>
          </div>
          
          {/* Équipements en badges */}
          <div className="flex flex-wrap gap-1">
            {hotel.amenities.slice(0, 3).map((amenity) => (
              <Badge key={amenity} variant="outline" className="text-xs border-gray-600 text-gray-300">
                {amenity}
              </Badge>
            ))}
            {hotel.amenities.length > 3 && (
              <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
                +{hotel.amenities.length - 3}
              </Badge>
            )}
          </div>
          
          <Button 
            className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90 transition-all duration-200"
            onClick={handleViewDetailsClick}
          >
            Voir détails et réserver
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default HotelCard;
