
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  MapPin,
  Star,
  Users,
  Eye,
  Calendar,
  DollarSign,
  Wifi,
  Car,
  Coffee,
  Tv,
  Bath,
  TrendingUp,
  Clock,
  CheckCircle
} from 'lucide-react';

interface HotelDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  hotel: {
    id: string;
    name: string;
    commune: string;
    address: string;
    pricePerHour: number;
    pricePerNight: number;
    rating: number;
    status: string;
    amenities: string[];
    images: string[];
    description: string;
    bookings: number;
    views: number;
  } | null;
}

const HotelDetailsDialog: React.FC<HotelDetailsDialogProps> = ({
  isOpen,
  onClose,
  hotel
}) => {
  if (!hotel) return null;

  const amenitiesOptions = [
    { id: 'wifi', label: 'WiFi', icon: Wifi },
    { id: 'parking', label: 'Parking', icon: Car },
    { id: 'restaurant', label: 'Restaurant', icon: Coffee },
    { id: 'tv', label: 'Télévision', icon: Tv },
    { id: 'bathroom', label: 'Salle de bain', icon: Bath }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'inactive': return 'bg-red-500';
      case 'pending': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'inactive': return 'Inactif';
      case 'pending': return 'En attente';
      default: return 'Inconnu';
    }
  };

  const getConversionRate = () => {
    if (hotel.views === 0) return 0;
    return ((hotel.bookings / hotel.views) * 100).toFixed(1);
  };

  const getRevenueEstimate = () => {
    return (hotel.bookings * hotel.pricePerHour * 3).toLocaleString(); // Estimation moyenne 3h par réservation
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-800 border-gray-700 max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-[#F6B800] text-xl">{hotel.name}</DialogTitle>
            <Badge className={`${getStatusColor(hotel.status)} text-white`}>
              {getStatusText(hotel.status)}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informations générales */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Informations générales
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-400">Commune</p>
                  <p className="text-[#FFF8F0] font-semibold">{hotel.commune}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400">Note moyenne</p>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-[#F6B800] mr-1" />
                    <p className="text-[#FFF8F0] font-semibold">{hotel.rating}/5</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400">Adresse complète</p>
                <p className="text-[#FFF8F0]">{hotel.address}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Description</p>
                <p className="text-[#FFF8F0]">{hotel.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Tarification */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                Tarification
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-600 rounded-lg">
                  <Clock className="w-6 h-6 text-[#F6B800] mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Prix par heure</p>
                  <p className="text-xl font-bold text-[#F6B800]">{hotel.pricePerHour.toLocaleString()} FCFA</p>
                </div>
                <div className="text-center p-4 bg-gray-600 rounded-lg">
                  <Calendar className="w-6 h-6 text-[#F6B800] mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Prix par nuit</p>
                  <p className="text-xl font-bold text-[#F6B800]">{hotel.pricePerNight.toLocaleString()} FCFA</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistiques de performance */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Statistiques de performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Eye className="w-6 h-6 text-blue-400" />
                  </div>
                  <p className="text-2xl font-bold text-[#F6B800]">{hotel.views}</p>
                  <p className="text-sm text-gray-400">Vues ce mois</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Users className="w-6 h-6 text-green-400" />
                  </div>
                  <p className="text-2xl font-bold text-[#F6B800]">{hotel.bookings}</p>
                  <p className="text-sm text-gray-400">Réservations</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <TrendingUp className="w-6 h-6 text-purple-400" />
                  </div>
                  <p className="text-2xl font-bold text-[#F6B800]">{getConversionRate()}%</p>
                  <p className="text-sm text-gray-400">Taux de conversion</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <DollarSign className="w-6 h-6 text-yellow-400" />
                  </div>
                  <p className="text-2xl font-bold text-[#F6B800]">{getRevenueEstimate()}</p>
                  <p className="text-sm text-gray-400">Revenus estimés (FCFA)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Services et équipements */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0] flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Services et équipements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {hotel.amenities.map((amenity) => {
                  const amenityInfo = amenitiesOptions.find(a => a.id === amenity);
                  return amenityInfo ? (
                    <div key={amenity} className="flex items-center p-3 bg-gray-600 rounded-lg">
                      <amenityInfo.icon className="w-5 h-5 text-[#F6B800] mr-3" />
                      <span className="text-[#FFF8F0]">{amenityInfo.label}</span>
                    </div>
                  ) : null;
                })}
              </div>
              {hotel.amenities.length === 0 && (
                <p className="text-gray-400 text-center py-4">Aucun service spécifié</p>
              )}
            </CardContent>
          </Card>

          {/* Images */}
          <Card className="bg-gray-700 border-gray-600">
            <CardHeader>
              <CardTitle className="text-[#FFF8F0]">Galerie photos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {hotel.images.map((image, index) => (
                  <div key={index} className="aspect-square bg-gray-600 rounded-lg flex items-center justify-center">
                    <span className="text-gray-400 text-sm">{image}</span>
                  </div>
                ))}
                {hotel.images.length === 0 && (
                  <div className="col-span-full text-center py-8">
                    <p className="text-gray-400">Aucune image disponible</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HotelDetailsDialog;
