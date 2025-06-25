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
  Megaphone,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Percent,
  Clock,
  Users,
  Copy,
  Eye,
  TrendingUp
} from 'lucide-react';
import PromoDetailsDialog from './PromoDetailsDialog';

const PromoManager = () => {
  const [promos, setPromos] = useState([
    {
      id: '1',
      name: 'Week-end Détente',
      type: 'percentage',
      value: 20,
      code: 'WEEKEND20',
      description: 'Profitez de 20% de réduction pour vos séjours du week-end',
      startDate: '2024-06-01',
      endDate: '2024-06-30',
      status: 'active',
      uses: 23,
      maxUses: 100,
      conditions: ['weekend', 'min_3h'],
      hotels: ['1', '2'],
      views: 156,
      conversions: 23
    },
    {
      id: '2',
      name: 'Première Visite',
      type: 'fixed',
      value: 5000,
      code: 'FIRST5K',
      description: 'Réduction de 5000 FCFA pour les nouveaux clients',
      startDate: '2024-06-01',
      endDate: '2024-12-31',
      status: 'active',
      uses: 47,
      maxUses: 200,
      conditions: ['new_customer'],
      hotels: ['1'],
      views: 289,
      conversions: 47
    },
    {
      id: '3',
      name: 'Nuit Spéciale',
      type: 'percentage',
      value: 15,
      code: 'NIGHT15',
      description: 'Offre spéciale pour les réservations nocturnes',
      startDate: '2024-05-15',
      endDate: '2024-06-15',
      status: 'expired',
      uses: 34,
      maxUses: 50,
      conditions: ['night_booking'],
      hotels: ['2'],
      views: 198,
      conversions: 34
    }
  ]);

  const [isCreatingPromo, setIsCreatingPromo] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);

  const hotels = [
    { id: '1', name: 'Villa Prestige Cocody' },
    { id: '2', name: 'Relax Inn Plateau' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'expired': return 'bg-red-500';
      case 'scheduled': return 'bg-blue-500';
      case 'paused': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Active';
      case 'expired': return 'Expirée';
      case 'scheduled': return 'Programmée';
      case 'paused': return 'En pause';
      default: return 'Inconnue';
    }
  };

  const copyPromoCode = (code) => {
    navigator.clipboard.writeText(code);
    // Toast notification would go here
  };

  const getConversionRate = (views, conversions) => {
    if (views === 0) return 0;
    return ((conversions / views) * 100).toFixed(1);
  };

  const handleShowDetails = (promo) => {
    setSelectedPromo(promo);
    setIsDetailsDialogOpen(true);
  };

  const handleCloseDetails = () => {
    setIsDetailsDialogOpen(false);
    setSelectedPromo(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#F6B800]">Gestion des Promotions</h2>
          <p className="text-gray-400">Créez et gérez vos offres promotionnelles</p>
        </div>
        <Dialog open={isCreatingPromo} onOpenChange={setIsCreatingPromo}>
          <DialogTrigger asChild>
            <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
              <Plus className="w-4 h-4 mr-2" />
              Créer une promotion
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700 max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-[#F6B800]">Nouvelle Promotion</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="promo-name" className="text-[#FFF8F0]">Nom de la promotion</Label>
                  <Input id="promo-name" className="bg-gray-700 border-gray-600" />
                </div>
                <div>
                  <Label htmlFor="promo-code" className="text-[#FFF8F0]">Code promo</Label>
                  <Input id="promo-code" className="bg-gray-700 border-gray-600" placeholder="ex: SUMMER2024" />
                </div>
              </div>

              <div>
                <Label htmlFor="description" className="text-[#FFF8F0]">Description</Label>
                <Textarea id="description" className="bg-gray-700 border-gray-600" rows={2} />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="type" className="text-[#FFF8F0]">Type de réduction</Label>
                  <Select>
                    <SelectTrigger className="bg-gray-700 border-gray-600">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Pourcentage</SelectItem>
                      <SelectItem value="fixed">Montant fixe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="value" className="text-[#FFF8F0]">Valeur</Label>
                  <Input id="value" type="number" className="bg-gray-700 border-gray-600" />
                </div>
                <div>
                  <Label htmlFor="max-uses" className="text-[#FFF8F0]">Utilisations max</Label>
                  <Input id="max-uses" type="number" className="bg-gray-700 border-gray-600" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="start-date" className="text-[#FFF8F0]">Date de début</Label>
                  <Input id="start-date" type="date" className="bg-gray-700 border-gray-600" />
                </div>
                <div>
                  <Label htmlFor="end-date" className="text-[#FFF8F0]">Date de fin</Label>
                  <Input id="end-date" type="date" className="bg-gray-700 border-gray-600" />
                </div>
              </div>

              <div>
                <Label className="text-[#FFF8F0]">Établissements concernés</Label>
                <div className="space-y-2 mt-2">
                  {hotels.map((hotel) => (
                    <div key={hotel.id} className="flex items-center space-x-2">
                      <input type="checkbox" id={`hotel-${hotel.id}`} className="rounded" />
                      <label htmlFor={`hotel-${hotel.id}`} className="text-sm text-gray-300">
                        {hotel.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-[#FFF8F0]">Conditions d'application</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {[
                    { id: 'weekend', label: 'Week-ends uniquement' },
                    { id: 'new_customer', label: 'Nouveaux clients' },
                    { id: 'min_3h', label: 'Minimum 3 heures' },
                    { id: 'night_booking', label: 'Réservations nocturnes' }
                  ].map((condition) => (
                    <div key={condition.id} className="flex items-center space-x-2">
                      <input type="checkbox" id={condition.id} className="rounded" />
                      <label htmlFor={condition.id} className="text-sm text-gray-300">
                        {condition.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsCreatingPromo(false)}>
                  Annuler
                </Button>
                <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                  Créer la promotion
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistiques des promotions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Promos actives</p>
                <p className="text-2xl font-bold text-[#F6B800]">2</p>
              </div>
              <Megaphone className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Utilisations</p>
                <p className="text-2xl font-bold text-[#F6B800]">70</p>
              </div>
              <Users className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Conversion moy.</p>
                <p className="text-2xl font-bold text-[#F6B800]">12.8%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Économies clients</p>
                <p className="text-2xl font-bold text-[#F6B800]">89K</p>
              </div>
              <Percent className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Liste des promotions */}
      <div className="space-y-4">
        {promos.map((promo) => (
          <Card key={promo.id} className="bg-gray-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-[#FFF8F0]">{promo.name}</h3>
                    <Badge className={`${getStatusColor(promo.status)} text-white`}>
                      {getStatusText(promo.status)}
                    </Badge>
                    <div className="flex items-center bg-gray-700 rounded px-2 py-1">
                      <span className="text-sm font-mono text-[#F6B800] mr-2">{promo.code}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyPromoCode(promo.code)}
                        className="h-auto p-1 text-gray-400 hover:text-[#F6B800]"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-3">{promo.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Réduction:</span>
                      <p className="text-[#F6B800] font-semibold">
                        {promo.type === 'percentage' ? `${promo.value}%` : `${promo.value.toLocaleString()} FCFA`}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-400">Période:</span>
                      <p className="text-[#FFF8F0]">
                        {new Date(promo.startDate).toLocaleDateString('fr-FR')} - {new Date(promo.endDate).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-400">Utilisations:</span>
                      <p className="text-[#FFF8F0]">{promo.uses} / {promo.maxUses}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Conversion:</span>
                      <p className="text-[#FFF8F0]">{getConversionRate(promo.views, promo.conversions)}%</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {promo.views} vues
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {promo.conversions} conversions
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-[#F6B800]"
                        onClick={() => handleShowDetails(promo)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Détails
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-[#F6B800]">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Dialog de détails */}
      <PromoDetailsDialog
        isOpen={isDetailsDialogOpen}
        onClose={handleCloseDetails}
        promo={selectedPromo}
      />
    </div>
  );
};

export default PromoManager;
