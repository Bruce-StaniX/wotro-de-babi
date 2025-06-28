import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, MapPin, Star, Shield, Wifi, Car, Phone, Clock, Users, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { HotelRepository } from '@/data/repositories/HotelRepository';
import LoadingSpinner from '@/components/LoadingSpinner';
import ContactDialog from '@/components/ContactDialog';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import StarRating from '@/components/StarRating';

const HotelDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showContactDialog, setShowContactDialog] = useState(false);

  const { data: hotel, isLoading, error } = useQuery({
    queryKey: ['hotel', id],
    queryFn: () => HotelRepository.getHotelById(id!),
    enabled: !!id,
  });

  const handleReservation = () => {
    toast({
      title: "Réservation initiée",
      description: "Vous allez être redirigé vers la page de réservation.",
    });
    navigate(`/booking/${id}`);
  };

  const handleContact = () => {
    setShowContactDialog(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#FFF8F0] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen bg-[#121212] text-[#FFF8F0] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Hôtel non trouvé</h1>
          <Button onClick={() => navigate('/')} className="bg-[#F6B800] text-[#121212]">
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  const amenityIcons: Record<string, any> = {
    'WiFi': Wifi,
    'Parking': Car,
    'Parking discret': Car,
    'Room service': Phone,
    'Climatisation': Clock,
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212] border-b border-gray-800 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-[#F6B800] hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold">Détails de l'établissement</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Image principale */}
        <div className="aspect-video bg-gray-700 rounded-lg mb-8 overflow-hidden">
          <img 
            src={hotel.image} 
            alt={hotel.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop';
            }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Informations principales */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{hotel.name}</h1>
                  <div className="flex items-center text-gray-300 mb-2">
                    <MapPin className="w-5 h-5 mr-2" />
                    {hotel.commune}
                  </div>
                  
                  {/* Système de notation intégré */}
                  <div className="mb-3">
                    <StarRating 
                      hotelId={hotel.id} 
                      hotelName={hotel.name}
                      showForm={true}
                      size="lg"
                    />
                  </div>
                </div>
                {hotel.certified && (
                  <Badge className="bg-[#F6B800] text-[#121212]">
                    <Shield className="w-4 h-4 mr-1" />
                    Certifié
                  </Badge>
                )}
              </div>

              <Separator className="bg-gray-700" />

              <div className="py-6">
                <h3 className="text-xl font-semibold mb-4">Description</h3>
                <p className="text-gray-300 leading-relaxed">
                  {hotel.description || `${hotel.name} vous offre un cadre discret et confortable pour vos moments d'intimité. Situé à ${hotel.commune}, cet établissement ${hotel.certified ? 'certifié' : ''} propose des équipements de qualité pour garantir votre confort et votre discrétion.`}
                </p>
              </div>

              <Separator className="bg-gray-700" />

              <div className="py-6">
                <h3 className="text-xl font-semibold mb-4">Équipements</h3>
                <div className="grid grid-cols-2 gap-4">
                  {hotel.amenities.map((amenity) => {
                    const IconComponent = amenityIcons[amenity] || Clock;
                    return (
                      <div key={amenity} className="flex items-center text-gray-300">
                        <IconComponent className="w-5 h-5 mr-3 text-[#F6B800]" />
                        {amenity}
                      </div>
                    );
                  })}
                </div>
              </div>

              <Separator className="bg-gray-700" />

              <div className="py-6">
                <h3 className="text-xl font-semibold mb-4">Niveau de discrétion</h3>
                <div className="flex items-center">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className={`w-3 h-3 rounded-full mr-2 ${
                        hotel.discretion === 'high' ? 'bg-green-500' :
                        hotel.discretion === 'medium' ? 'bg-yellow-500' : 'bg-gray-500'
                      }`} />
                      <span className="font-medium">
                        {hotel.discretion === 'high' ? 'Très discret' :
                         hotel.discretion === 'medium' ? 'Modérément discret' : 'Standard'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">
                      {hotel.discretion === 'high' ? 'Entrée séparée, parking privé, intimité maximale' :
                       hotel.discretion === 'medium' ? 'Discrétion assurée, espaces privatifs' : 'Discrétion standard'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Panneau de réservation */}
          <div className="lg:col-span-1">
            <Card className="bg-gray-800 border-gray-700 sticky top-24">
              <CardHeader>
                <CardTitle className="text-[#FFF8F0]">Tarification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Prix à l'heure</span>
                    <span className="font-semibold">{hotel.pricePerHour.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Prix par nuit</span>
                    <span className="font-semibold">{hotel.pricePerNight.toLocaleString()} FCFA</span>
                  </div>
                </div>

                <Separator className="bg-gray-700" />

                <div className="space-y-3">
                  <Button 
                    className="w-full bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
                    onClick={handleReservation}
                  >
                    Réserver maintenant
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full border-gray-600 text-gray-300"
                    onClick={handleContact}
                  >
                    Contacter
                  </Button>
                </div>

                <div className="text-xs text-gray-400 text-center mt-4">
                  <p>* Tarifs sujets à disponibilité</p>
                  <p>* Paiement sécurisé garanti</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <ContactDialog
        isOpen={showContactDialog}
        onClose={() => setShowContactDialog(false)}
        hotelName={hotel.name}
        hotelId={hotel.id}
      />
    </div>
  );
};

export default HotelDetails;
