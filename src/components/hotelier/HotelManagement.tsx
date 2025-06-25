
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Plus,
  Edit,
  Trash2,
  Upload,
  MapPin,
  Star,
  Users,
  Wifi,
  Car,
  Coffee,
  Tv,
  Bath
} from 'lucide-react';

const HotelManagement = () => {
  const [hotels, setHotels] = useState([
    {
      id: '1',
      name: 'Villa Prestige Cocody',
      commune: 'Cocody',
      address: 'Rue des Jardins, Cocody',
      pricePerHour: 15000,
      pricePerNight: 35000,
      rating: 4.7,
      status: 'active',
      amenities: ['wifi', 'parking', 'restaurant', 'tv', 'bathroom'],
      images: ['hotel1.jpg', 'hotel2.jpg'],
      description: 'Établissement haut de gamme avec service premium.',
      bookings: 45,
      views: 892
    },
    {
      id: '2',
      name: 'Relax Inn Plateau',
      commune: 'Plateau',
      address: 'Avenue Chardy, Plateau',
      pricePerHour: 12000,
      pricePerNight: 28000,
      rating: 4.2,
      status: 'active',
      amenities: ['wifi', 'tv', 'bathroom'],
      images: ['hotel3.jpg'],
      description: 'Établissement confortable au cœur du Plateau.',
      bookings: 32,
      views: 654
    }
  ]);

  const [isAddingHotel, setIsAddingHotel] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);

  const amenitiesOptions = [
    { id: 'wifi', label: 'WiFi', icon: Wifi },
    { id: 'parking', label: 'Parking', icon: Car },
    { id: 'restaurant', label: 'Restaurant', icon: Coffee },
    { id: 'tv', label: 'Télévision', icon: Tv },
    { id: 'bathroom', label: 'Salle de bain', icon: Bath }
  ];

  const communes = [
    'Plateau', 'Cocody', 'Marcory', 'Yopougon', 'Adjamé', 
    'Attécoubé', 'Abobo', 'Koumassi', 'Treichville', 'Port-Bouët'
  ];

  const handleAddHotel = () => {
    setIsAddingHotel(true);
  };

  const handleEditHotel = (hotel) => {
    setEditingHotel(hotel);
  };

  const handleDeleteHotel = (hotelId) => {
    setHotels(hotels.filter(h => h.id !== hotelId));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'inactive': return 'bg-red-500';
      case 'pending': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'inactive': return 'Inactif';
      case 'pending': return 'En attente';
      default: return 'Inconnu';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#F6B800]">Gestion des Établissements</h2>
          <p className="text-gray-400">Gérez vos hôtels et leurs informations</p>
        </div>
        <Dialog open={isAddingHotel} onOpenChange={setIsAddingHotel}>
          <DialogTrigger asChild>
            <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un établissement
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700 max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-[#F6B800]">Nouvel Établissement</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-[#FFF8F0]">Nom de l'établissement</Label>
                  <Input id="name" className="bg-gray-700 border-gray-600" />
                </div>
                <div>
                  <Label htmlFor="commune" className="text-[#FFF8F0]">Commune</Label>
                  <Select>
                    <SelectTrigger className="bg-gray-700 border-gray-600">
                      <SelectValue placeholder="Sélectionner une commune" />
                    </SelectTrigger>
                    <SelectContent>
                      {communes.map((commune) => (
                        <SelectItem key={commune} value={commune}>
                          {commune}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="address" className="text-[#FFF8F0]">Adresse complète</Label>
                <Input id="address" className="bg-gray-700 border-gray-600" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="priceHour" className="text-[#FFF8F0]">Prix par heure (FCFA)</Label>
                  <Input id="priceHour" type="number" className="bg-gray-700 border-gray-600" />
                </div>
                <div>
                  <Label htmlFor="priceNight" className="text-[#FFF8F0]">Prix par nuit (FCFA)</Label>
                  <Input id="priceNight" type="number" className="bg-gray-700 border-gray-600" />
                </div>
              </div>

              <div>
                <Label htmlFor="description" className="text-[#FFF8F0]">Description</Label>
                <Textarea id="description" className="bg-gray-700 border-gray-600" rows={3} />
              </div>

              <div>
                <Label className="text-[#FFF8F0]">Services et équipements</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {amenitiesOptions.map((amenity) => (
                    <div key={amenity.id} className="flex items-center space-x-2">
                      <input type="checkbox" id={amenity.id} className="rounded" />
                      <label htmlFor={amenity.id} className="text-sm text-gray-300 flex items-center">
                        <amenity.icon className="w-4 h-4 mr-1" />
                        {amenity.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-[#FFF8F0]">Photos de l'établissement</Label>
                <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
                  <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-400">Cliquez pour télécharger des photos</p>
                  <p className="text-xs text-gray-500">JPG, PNG, WebP jusqu'à 5MB</p>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddingHotel(false)}>
                  Annuler
                </Button>
                <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                  Créer l'établissement
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {hotels.map((hotel) => (
          <Card key={hotel.id} className="bg-gray-800 border-gray-700">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-[#F6B800] text-lg">{hotel.name}</CardTitle>
                  <div className="flex items-center text-gray-400 text-sm mt-1">
                    <MapPin className="w-4 h-4 mr-1" />
                    {hotel.commune}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={`${getStatusColor(hotel.status)} text-white`}>
                    {getStatusText(hotel.status)}
                  </Badge>
                  <div className="flex">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditHotel(hotel)}
                      className="text-gray-400 hover:text-[#F6B800]"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteHotel(hotel.id)}
                      className="text-gray-400 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-gray-300 text-sm">{hotel.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 mr-1" />
                      <span className="text-sm text-gray-300">{hotel.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 text-blue-400 mr-1" />
                      <span className="text-sm text-gray-300">{hotel.bookings} réservations</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">À partir de</p>
                    <p className="text-[#F6B800] font-semibold">{hotel.pricePerHour.toLocaleString()} FCFA/h</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {hotel.amenities.map((amenity) => {
                    const amenityInfo = amenitiesOptions.find(a => a.id === amenity);
                    return amenityInfo ? (
                      <Badge key={amenity} variant="outline" className="text-xs border-gray-600">
                        <amenityInfo.icon className="w-3 h-3 mr-1" />
                        {amenityInfo.label}
                      </Badge>
                    ) : null;
                  })}
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-gray-700">
                  <span className="text-sm text-gray-400">{hotel.views} vues ce mois</span>
                  <Button variant="outline" className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black">
                    Voir les détails
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default HotelManagement;
