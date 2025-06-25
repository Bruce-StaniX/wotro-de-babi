
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, Shield, Wifi, Car, Snowflake, Phone, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Hotel } from '@/types/hotel';
import { mockHotels } from '@/data/mockData';
import Header from '@/components/Header';
import { useToast } from '@/hooks/use-toast';

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [discreteMode, setDiscreteMode] = useState(
    localStorage.getItem('wotro_discrete_mode') === 'true'
  );

  const hotel = mockHotels.find(h => h.id === id);

  if (!hotel) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
        <Header discreteMode={discreteMode} onToggleDiscreteMode={() => setDiscreteMode(!discreteMode)} />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Hôtel non trouvé</h1>
            <Button onClick={() => navigate('/')} className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90">
              Retour à l'accueil
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleReservation = (type: 'hour' | 'night') => {
    const price = type === 'hour' ? hotel.pricePerHour : hotel.pricePerNight;
    const duration = type === 'hour' ? 'heure' : 'nuit';
    
    toast({
      title: "Réservation initiée",
      description: `Réservation pour une ${duration} à ${price.toLocaleString()} FCFA`,
    });

    // Ici on redirigerait vers une page de réservation
    console.log(`Réservation ${type} pour l'hôtel ${hotel.name}`);
  };

  const amenityIcons: Record<string, any> = {
    'WiFi': Wifi,
    'Climatisation': Snowflake,
    'Parking': Car,
    'Parking discret': Car,
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <Header discreteMode={discreteMode} onToggleDiscreteMode={() => setDiscreteMode(!discreteMode)} />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Button 
          onClick={() => navigate('/')}
          variant="ghost"
          className="mb-6 text-[#F6B800] hover:bg-[#F6B800]/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour aux résultats
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Images et informations principales */}
          <div className="lg:col-span-2">
            <Card className="bg-gray-800 border-gray-700 mb-6">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-[#FFF8F0] text-2xl mb-2">{hotel.name}</CardTitle>
                    <div className="flex items-center text-gray-300 mb-2">
                      <MapPin className="w-4 h-4 mr-2" />
                      {hotel.commune}
                    </div>
                    <div className="flex items-center text-gray-300">
                      <Star className="w-4 h-4 mr-2 text-[#F6B800]" />
                      {hotel.rating}/5 - Excellent
                    </div>
                  </div>
                  {hotel.certified && (
                    <Badge className="bg-[#F6B800] text-[#121212]">
                      <Shield className="w-3 h-3 mr-1" />
                      Certifié
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[#F6B800] rounded-full flex items-center justify-center mb-2 mx-auto">
                      <span className="text-2xl">🏨</span>
                    </div>
                    <p className="text-gray-400">Photos à venir</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-700 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Niveau de discrétion</h3>
                    <Badge variant={hotel.discretion === 'high' ? 'default' : 'outline'}>
                      {hotel.discretion === 'high' ? 'Très discret' : 
                       hotel.discretion === 'medium' ? 'Modérément discret' : 'Standard'}
                    </Badge>
                  </div>
                  <div className="bg-gray-700 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Disponibilité</h3>
                    <div className="flex items-center text-green-400">
                      <Clock className="w-4 h-4 mr-1" />
                      24h/24
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Équipements</h3>
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities.map((amenity) => {
                      const IconComponent = amenityIcons[amenity];
                      return (
                        <Badge key={amenity} variant="outline" className="border-gray-600 text-gray-300">
                          {IconComponent && <IconComponent className="w-3 h-3 mr-1" />}
                          {amenity}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Réservation */}
          <div className="lg:col-span-1">
            <Card className="bg-gray-800 border-gray-700 sticky top-24">
              <CardHeader>
                <CardTitle className="text-[#FFF8F0]">Réservation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="bg-gray-700 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-300">Par heure</span>
                      <span className="font-bold text-[#F6B800]">
                        {hotel.pricePerHour.toLocaleString()} FCFA
                      </span>
                    </div>
                    <Button 
                      className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                      onClick={() => handleReservation('hour')}
                    >
                      Réserver à l'heure
                    </Button>
                  </div>

                  <div className="bg-gray-700 p-4 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-300">Par nuit</span>
                      <span className="font-bold text-[#F6B800]">
                        {hotel.pricePerNight.toLocaleString()} FCFA
                      </span>
                    </div>
                    <Button 
                      className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                      onClick={() => handleReservation('night')}
                    >
                      Réserver pour la nuit
                    </Button>
                  </div>
                </div>

                <div className="border-t border-gray-600 pt-4">
                  <div className="flex items-center text-sm text-gray-400 mb-2">
                    <Phone className="w-4 h-4 mr-2" />
                    Contact direct disponible
                  </div>
                  <p className="text-xs text-gray-500">
                    Réservation sécurisée et confidentielle
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
