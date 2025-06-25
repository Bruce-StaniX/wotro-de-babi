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
  MapPin,
  Star,
  Users,
  Wifi,
  Car,
  Coffee,
  Tv,
  Bath,
  Eye
} from 'lucide-react';
import ImageUpload from './ImageUpload';
import HotelDetailsDialog from './HotelDetailsDialog';
import { useToast } from '@/hooks/use-toast';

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
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    commune: '',
    address: '',
    pricePerHour: '',
    pricePerNight: '',
    description: '',
    amenities: [],
    images: []
  });

  const { toast } = useToast();

  const amenitiesOptions = [
    { id: 'wifi', label: 'WiFi', icon: Wifi },
    { id: 'parking', label: 'Parking', icon: Car },
    { id: 'restaurant', label: 'Restaurant', icon: Coffee },
    { id: 'tv', label: 'Télévision', icon: Tv },
    { id: 'bathroom', label: 'Salle de bain', icon: Bath }
  ];

  const communes = [
    'Abobo', 'Adjamé', 'Alépé', 'Anyama', 'Assinie', 'Attécoubé', 'Azaguié',
    'Bassam', 'Bingerville', 'Bonoua', 'Cocody', 'Dabou', 'Jacqueville',
    'Koumassi', 'Marcory', 'Plateau', 'Port-Bouët', 'Songon', 'Treichville', 'Yopougon'
  ].sort();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAmenityChange = (amenityId) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter(id => id !== amenityId)
        : [...prev.amenities, amenityId]
    }));
  };

  const handleImagesChange = (images) => {
    setFormData(prev => ({
      ...prev,
      images
    }));
  };

  const handleSubmit = () => {
    // Validation basique
    if (!formData.name || !formData.commune || !formData.pricePerHour) {
      toast({
        title: "Erreur de validation",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    // Simuler la création de l'établissement
    const newHotel = {
      id: Date.now().toString(),
      name: formData.name,
      commune: formData.commune,
      address: formData.address,
      pricePerHour: parseInt(formData.pricePerHour),
      pricePerNight: parseInt(formData.pricePerNight) || 0,
      rating: 0,
      status: 'pending',
      amenities: formData.amenities,
      images: formData.images.map(img => img.name), // En réalité, on uploadrait les fichiers
      description: formData.description,
      bookings: 0,
      views: 0
    };

    setHotels(prev => [...prev, newHotel]);
    
    // Réinitialiser le formulaire
    setFormData({
      name: '',
      commune: '',
      address: '',
      pricePerHour: '',
      pricePerNight: '',
      description: '',
      amenities: [],
      images: []
    });
    
    setIsAddingHotel(false);
    
    toast({
      title: "Établissement créé",
      description: `${formData.name} a été ajouté avec succès. ${formData.images.length} photo(s) téléchargée(s).`,
    });
  };

  const handleAddHotel = () => {
    setIsAddingHotel(true);
  };

  const handleEditHotel = (hotel) => {
    setEditingHotel(hotel);
  };

  const handleDeleteHotel = (hotelId) => {
    setHotels(hotels.filter(h => h.id !== hotelId));
    toast({
      title: "Établissement supprimé",
      description: "L'établissement a été supprimé avec succès.",
    });
  };

  const handleViewDetails = (hotel) => {
    setSelectedHotel(hotel);
    setIsDetailsDialogOpen(true);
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
          <DialogContent className="bg-gray-800 border-gray-700 max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-[#F6B800]">Nouvel Établissement</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-[#FFF8F0]">Nom de l'établissement *</Label>
                  <Input 
                    id="name" 
                    className="bg-gray-700 border-gray-600"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="commune" className="text-[#FFF8F0]">Commune *</Label>
                  <Select value={formData.commune} onValueChange={(value) => handleInputChange('commune', value)}>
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
                <Input 
                  id="address" 
                  className="bg-gray-700 border-gray-600"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="priceHour" className="text-[#FFF8F0]">Prix par heure (FCFA) *</Label>
                  <Input 
                    id="priceHour" 
                    type="number" 
                    className="bg-gray-700 border-gray-600"
                    value={formData.pricePerHour}
                    onChange={(e) => handleInputChange('pricePerHour', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="priceNight" className="text-[#FFF8F0]">Prix par nuit (FCFA)</Label>
                  <Input 
                    id="priceNight" 
                    type="number" 
                    className="bg-gray-700 border-gray-600"
                    value={formData.pricePerNight}
                    onChange={(e) => handleInputChange('pricePerNight', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description" className="text-[#FFF8F0]">Description</Label>
                <Textarea 
                  id="description" 
                  className="bg-gray-700 border-gray-600" 
                  rows={3}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                />
              </div>

              <div>
                <Label className="text-[#FFF8F0]">Services et équipements</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {amenitiesOptions.map((amenity) => (
                    <div key={amenity.id} className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        id={amenity.id} 
                        className="rounded"
                        checked={formData.amenities.includes(amenity.id)}
                        onChange={() => handleAmenityChange(amenity.id)}
                      />
                      <label htmlFor={amenity.id} className="text-sm text-gray-300 flex items-center">
                        <amenity.icon className="w-4 h-4 mr-1" />
                        {amenity.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <ImageUpload
                onImagesChange={handleImagesChange}
                maxImages={10}
                maxSizeInMB={5}
              />

              <div className="flex justify-end space-x-2 pt-4 border-t border-gray-700">
                <Button variant="outline" onClick={() => setIsAddingHotel(false)}>
                  Annuler
                </Button>
                <Button 
                  className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
                  onClick={handleSubmit}
                >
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
                  <Button 
                    variant="outline" 
                    className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
                    onClick={() => handleViewDetails(hotel)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Voir les détails
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <HotelDetailsDialog
        isOpen={isDetailsDialogOpen}
        onClose={() => setIsDetailsDialogOpen(false)}
        hotel={selectedHotel}
      />
    </div>
  );
};

export default HotelManagement;
