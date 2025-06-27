
import React, { useState } from 'react';
import { Hotel } from '@/types/hotel';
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
import { Edit, Trash2, Plus, Save, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { establishmentService } from '@/services/establishmentService';
import { communes } from '@/data/mockData';

interface EstablishmentEditorProps {
  establishments: Hotel[];
  onEstablishmentsChange: (establishments: Hotel[]) => void;
}

const EstablishmentEditor: React.FC<EstablishmentEditorProps> = ({
  establishments,
  onEstablishmentsChange
}) => {
  const [editingHotel, setEditingHotel] = useState<Hotel | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formData, setFormData] = useState<Partial<Hotel>>({});
  const { toast } = useToast();

  const amenitiesOptions = [
    'WiFi', 'Climatisation', 'Parking', 'Parking discret', 'Room service',
    'Restaurant', 'Bar', 'Spa', 'Piscine', 'Gym', 'Vue océan', 'Jardin privé',
    'Accès plage', 'Plage privée'
  ];

  const handleEdit = (hotel: Hotel) => {
    setEditingHotel(hotel);
    setFormData(hotel);
  };

  const handleDelete = (id: string) => {
    if (establishmentService.deleteEstablishment(id)) {
      onEstablishmentsChange(establishmentService.getAllEstablishments());
      toast({
        title: "Établissement supprimé",
        description: "L'établissement a été supprimé avec succès.",
      });
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.commune) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    if (editingHotel) {
      // Modification
      const updated = establishmentService.updateEstablishment(editingHotel.id, formData as Hotel);
      if (updated) {
        onEstablishmentsChange(establishmentService.getAllEstablishments());
        toast({
          title: "Établissement modifié",
          description: "L'établissement a été modifié avec succès.",
        });
      }
    } else {
      // Ajout
      const newHotel = establishmentService.addEstablishment({
        name: formData.name!,
        commune: formData.commune!,
        pricePerHour: formData.pricePerHour || 0,
        pricePerNight: formData.pricePerNight || 0,
        rating: formData.rating || 0,
        certified: formData.certified || false,
        image: formData.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
        amenities: formData.amenities || [],
        discretion: formData.discretion || 'medium'
      });
      
      onEstablishmentsChange(establishmentService.getAllEstablishments());
      toast({
        title: "Établissement ajouté",
        description: "Le nouvel établissement a été ajouté avec succès.",
      });
    }

    setEditingHotel(null);
    setIsAddingNew(false);
    setFormData({});
  };

  const handleCancel = () => {
    setEditingHotel(null);
    setIsAddingNew(false);
    setFormData({});
  };

  const handleInputChange = (field: keyof Hotel, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAmenityToggle = (amenity: string) => {
    const currentAmenities = formData.amenities || [];
    const newAmenities = currentAmenities.includes(amenity)
      ? currentAmenities.filter(a => a !== amenity)
      : [...currentAmenities, amenity];
    
    handleInputChange('amenities', newAmenities);
  };

  const EditForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nom *</Label>
          <Input
            id="name"
            value={formData.name || ''}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className="bg-gray-700 border-gray-600"
          />
        </div>
        <div>
          <Label htmlFor="commune">Commune *</Label>
          <Select
            value={formData.commune || ''}
            onValueChange={(value) => handleInputChange('commune', value)}
          >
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
        <Label htmlFor="image">URL de l'image</Label>
        <Input
          id="image"
          value={formData.image || ''}
          onChange={(e) => handleInputChange('image', e.target.value)}
          className="bg-gray-700 border-gray-600"
          placeholder="https://images.unsplash.com/..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="priceHour">Prix/heure (FCFA)</Label>
          <Input
            id="priceHour"
            type="number"
            value={formData.pricePerHour || ''}
            onChange={(e) => handleInputChange('pricePerHour', parseInt(e.target.value) || 0)}
            className="bg-gray-700 border-gray-600"
          />
        </div>
        <div>
          <Label htmlFor="priceNight">Prix/nuit (FCFA)</Label>
          <Input
            id="priceNight"
            type="number"
            value={formData.pricePerNight || ''}
            onChange={(e) => handleInputChange('pricePerNight', parseInt(e.target.value) || 0)}
            className="bg-gray-700 border-gray-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="rating">Note</Label>
          <Input
            id="rating"
            type="number"
            step="0.1"
            min="0"
            max="5"
            value={formData.rating || ''}
            onChange={(e) => handleInputChange('rating', parseFloat(e.target.value) || 0)}
            className="bg-gray-700 border-gray-600"
          />
        </div>
        <div>
          <Label htmlFor="discretion">Niveau de discrétion</Label>
          <Select
            value={formData.discretion || 'medium'}
            onValueChange={(value: 'high' | 'medium' | 'low') => handleInputChange('discretion', value)}
          >
            <SelectTrigger className="bg-gray-700 border-gray-600">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="high">Très discret</SelectItem>
              <SelectItem value="medium">Modérément discret</SelectItem>
              <SelectItem value="low">Standard</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="certified"
          checked={formData.certified || false}
          onChange={(e) => handleInputChange('certified', e.target.checked)}
          className="rounded"
        />
        <Label htmlFor="certified">Certifié Hotro</Label>
      </div>

      <div>
        <Label>Équipements</Label>
        <div className="grid grid-cols-3 gap-2 mt-2">
          {amenitiesOptions.map((amenity) => (
            <div key={amenity} className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={amenity}
                checked={(formData.amenities || []).includes(amenity)}
                onChange={() => handleAmenityToggle(amenity)}
                className="rounded"
              />
              <label htmlFor={amenity} className="text-sm text-gray-300">
                {amenity}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end space-x-2 pt-4 border-t border-gray-700">
        <Button variant="outline" onClick={handleCancel}>
          <X className="w-4 h-4 mr-2" />
          Annuler
        </Button>
        <Button onClick={handleSave} className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
          <Save className="w-4 h-4 mr-2" />
          {editingHotel ? 'Modifier' : 'Ajouter'}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-[#F6B800]">Gestion des Établissements</h3>
        <Dialog open={isAddingNew} onOpenChange={setIsAddingNew}>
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
            <EditForm />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {establishments.map((hotel) => (
          <Card key={hotel.id} className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <CardTitle className="text-[#F6B800] text-sm">{hotel.name}</CardTitle>
                <div className="flex space-x-1">
                  <Dialog open={editingHotel?.id === hotel.id} onOpenChange={(open) => !open && handleCancel()}>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(hotel)}
                        className="text-gray-400 hover:text-[#F6B800] h-8 w-8 p-0"
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-gray-800 border-gray-700 max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-[#F6B800]">Modifier l'Établissement</DialogTitle>
                      </DialogHeader>
                      <EditForm />
                    </DialogContent>
                  </Dialog>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(hotel.id)}
                    className="text-gray-400 hover:text-red-400 h-8 w-8 p-0"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-24 object-cover rounded"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop';
                  }}
                />
                <p className="text-gray-400 text-xs">{hotel.commune}</p>
                <div className="flex justify-between text-xs">
                  <span>{hotel.pricePerHour.toLocaleString()} FCFA/h</span>
                  <Badge variant={hotel.certified ? "default" : "secondary"} className="text-xs">
                    {hotel.certified ? "Certifié" : "Standard"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EstablishmentEditor;
