import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar, Clock, TrendingUp, Settings, Plus, Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const DynamicPricing = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedHotel, setSelectedHotel] = useState('1');
  const [isConfigDialogOpen, setIsConfigDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [newRule, setNewRule] = useState({
    name: '',
    type: 'demand',
    condition: '',
    multiplier: '1.0',
    description: '',
    active: true
  });

  const { toast } = useToast();

  const hotels = [
    { id: '1', name: 'Villa Prestige Cocody', basePrice: 15000 },
    { id: '2', name: 'Relax Inn Plateau', basePrice: 12000 }
  ];

  const [pricingRules, setPricingRules] = useState([
    {
      id: '1',
      name: 'Week-end Premium',
      type: 'weekly',
      condition: 'weekend',
      multiplier: 1.3,
      active: true,
      description: 'Augmentation de 30% les week-ends'
    },
    {
      id: '2',
      name: 'Forte demande',
      type: 'demand',
      condition: 'high_demand',
      multiplier: 1.5,
      active: true,
      description: 'Augmentation de 50% en cas de forte demande'
    },
    {
      id: '3',
      name: 'Promotion nocturne',
      type: 'time',
      condition: 'late_night',
      multiplier: 0.8,
      active: false,
      description: 'Réduction de 20% après 22h'
    }
  ]);

  const timeSlots = [
    { time: '10:00', basePrice: 15000, dynamicPrice: 15000, status: 'available', demand: 'low' },
    { time: '12:00', basePrice: 15000, dynamicPrice: 16500, status: 'available', demand: 'medium' },
    { time: '14:00', basePrice: 15000, dynamicPrice: 19500, status: 'available', demand: 'high' },
    { time: '16:00', basePrice: 15000, dynamicPrice: 22500, status: 'booked', demand: 'very_high' },
    { time: '18:00', basePrice: 15000, dynamicPrice: 19500, status: 'available', demand: 'high' },
    { time: '20:00', basePrice: 15000, dynamicPrice: 16500, status: 'available', demand: 'medium' },
    { time: '22:00', basePrice: 15000, dynamicPrice: 12000, status: 'available', demand: 'low' }
  ];

  const getDemandColor = (demand) => {
    switch (demand) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-orange-500';
      case 'very_high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getDemandText = (demand) => {
    switch (demand) {
      case 'low': return 'Faible';
      case 'medium': return 'Moyenne';
      case 'high': return 'Élevée';
      case 'very_high': return 'Très élevée';
      default: return 'Inconnue';
    }
  };

  const handleCreateRule = () => {
    if (!newRule.name || !newRule.condition || !newRule.multiplier) {
      toast({
        title: "Erreur de validation",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    const rule = {
      id: Date.now().toString(),
      ...newRule,
      multiplier: parseFloat(newRule.multiplier)
    };

    setPricingRules(prev => [...prev, rule]);
    setNewRule({
      name: '',
      type: 'demand',
      condition: '',
      multiplier: '1.0',
      description: '',
      active: true
    });
    setIsConfigDialogOpen(false);

    toast({
      title: "Règle créée",
      description: `La règle "${rule.name}" a été ajoutée avec succès.`,
    });
  };

  const handleToggleRule = (ruleId) => {
    setPricingRules(prev =>
      prev.map(rule =>
        rule.id === ruleId ? { ...rule, active: !rule.active } : rule
      )
    );
    
    const rule = pricingRules.find(r => r.id === ruleId);
    toast({
      title: "Règle mise à jour",
      description: `La règle "${rule.name}" a été ${rule.active ? 'désactivée' : 'activée'}.`,
    });
  };

  const handleDeleteRule = (ruleId) => {
    const rule = pricingRules.find(r => r.id === ruleId);
    setPricingRules(prev => prev.filter(r => r.id !== ruleId));
    
    toast({
      title: "Règle supprimée",
      description: `La règle "${rule.name}" a été supprimée.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#F6B800]">Tarification Dynamique</h2>
          <p className="text-gray-400">Optimisez vos prix en temps réel selon la demande</p>
        </div>
        <Dialog open={isConfigDialogOpen} onOpenChange={setIsConfigDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
              <Settings className="w-4 h-4 mr-2" />
              Configurer les règles
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700 max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-[#F6B800]">Configuration des Règles de Tarification</DialogTitle>
              <DialogDescription className="text-gray-400">
                Gérez vos règles de tarification dynamique pour optimiser vos revenus
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-8 p-4">
              {/* Section création nouvelle règle */}
              <div className="space-y-4 p-4 border border-gray-600 rounded-lg bg-gray-700/30">
                <h3 className="text-lg font-semibold text-[#FFF8F0] flex items-center">
                  <Plus className="w-5 h-5 mr-2 text-[#F6B800]" />
                  Créer une nouvelle règle
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rule-name" className="text-[#FFF8F0] text-sm font-medium">
                      Nom de la règle *
                    </Label>
                    <Input
                      id="rule-name"
                      className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                      value={newRule.name}
                      onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="ex: Promotion matinale"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rule-type" className="text-[#FFF8F0] text-sm font-medium">
                      Type de règle
                    </Label>
                    <Select value={newRule.type} onValueChange={(value) => setNewRule(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger className="bg-gray-700 border-gray-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700 z-50">
                        <SelectItem value="demand">Basée sur la demande</SelectItem>
                        <SelectItem value="time">Basée sur l'heure</SelectItem>
                        <SelectItem value="weekly">Basée sur les jours</SelectItem>
                        <SelectItem value="seasonal">Saisonnière</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rule-condition" className="text-[#FFF8F0] text-sm font-medium">
                      Condition *
                    </Label>
                    <Input
                      id="rule-condition"
                      className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                      value={newRule.condition}
                      onChange={(e) => setNewRule(prev => ({ ...prev, condition: e.target.value }))}
                      placeholder="ex: morning, weekend, high_demand"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rule-multiplier" className="text-[#FFF8F0] text-sm font-medium">
                      Multiplicateur * (ex: 1.3 = +30%, 0.8 = -20%)
                    </Label>
                    <Input
                      id="rule-multiplier"
                      type="number"
                      step="0.1"
                      min="0.1"
                      max="3"
                      className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                      value={newRule.multiplier}
                      onChange={(e) => setNewRule(prev => ({ ...prev, multiplier: e.target.value }))}
                      placeholder="1.0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rule-description" className="text-[#FFF8F0] text-sm font-medium">
                    Description
                  </Label>
                  <Input
                    id="rule-description"
                    className="bg-gray-700 border-gray-600 text-[#FFF8F0]"
                    value={newRule.description}
                    onChange={(e) => setNewRule(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Description de la règle"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <Button 
                    type="button"
                    variant="outline" 
                    onClick={() => setIsConfigDialogOpen(false)}
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    Annuler
                  </Button>
                  <Button
                    type="button"
                    className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
                    onClick={handleCreateRule}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Créer la règle
                  </Button>
                </div>
              </div>

              {/* Section règles existantes */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[#FFF8F0] flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-[#F6B800]" />
                  Règles existantes ({pricingRules.length})
                </h3>
                <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                  {pricingRules.map((rule) => (
                    <div
                      key={rule.id}
                      className={`p-4 rounded-lg border transition-all ${
                        rule.active 
                          ? 'border-green-500 bg-green-500/10' 
                          : 'border-gray-600 bg-gray-700/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="font-medium text-[#FFF8F0] truncate">{rule.name}</h4>
                            <Badge
                              className={`${
                                rule.active 
                                  ? 'bg-green-500 text-white' 
                                  : 'bg-gray-500 text-white'
                              } flex-shrink-0`}
                            >
                              {rule.active ? 'Actif' : 'Inactif'}
                            </Badge>
                            <Badge 
                              variant="outline" 
                              className="border-gray-600 text-gray-300 flex-shrink-0"
                            >
                              {rule.multiplier > 1 ? '+' : ''}{((rule.multiplier - 1) * 100).toFixed(0)}%
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-400 mb-2">{rule.description}</p>
                          <div className="flex flex-wrap gap-2 text-xs">
                            <span className="px-2 py-1 bg-gray-600 rounded text-gray-300">
                              Type: {rule.type}
                            </span>
                            <span className="px-2 py-1 bg-gray-600 rounded text-gray-300">
                              Condition: {rule.condition}
                            </span>
                          </div>
                        </div>
                        <div className="flex space-x-2 ml-4 flex-shrink-0">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleRule(rule.id)}
                            className="text-gray-400 hover:text-[#F6B800] h-8 w-8 p-0"
                            title={rule.active ? 'Désactiver' : 'Activer'}
                          >
                            <Settings className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteRule(rule.id)}
                            className="text-gray-400 hover:text-red-400 h-8 w-8 p-0"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Sélection hôtel et date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] text-lg">Sélection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="hotel-select" className="text-[#FFF8F0]">Établissement</Label>
              <select
                id="hotel-select"
                value={selectedHotel}
                onChange={(e) => setSelectedHotel(e.target.value)}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-[#FFF8F0] mt-1"
              >
                {hotels.map((hotel) => (
                  <option key={hotel.id} value={hotel.id}>
                    {hotel.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="date-select" className="text-[#FFF8F0]">Date</Label>
              <Input
                id="date-select"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-gray-700 border-gray-600 mt-1"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] text-lg">Aperçu des gains</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Prix de base total:</span>
                <span className="text-[#FFF8F0] font-semibold">105,000 FCFA</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Prix dynamique total:</span>
                <span className="text-[#F6B800] font-semibold">122,500 FCFA</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-700">
                <span className="text-green-400">Gain supplémentaire:</span>
                <span className="text-green-400 font-bold">+17,500 FCFA (+16.7%)</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Calendrier de tarification */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Tarification du {new Date(selectedDate).toLocaleDateString('fr-FR')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {timeSlots.map((slot, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 transition-all ${
                  slot.status === 'booked' 
                    ? 'border-red-500 bg-red-500/10' 
                    : 'border-gray-600 bg-gray-700/50 hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-gray-400 mr-1" />
                    <span className="font-semibold text-[#FFF8F0]">{slot.time}</span>
                  </div>
                  <Badge className={`${getDemandColor(slot.demand)} text-white text-xs`}>
                    {getDemandText(slot.demand)}
                  </Badge>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Base:</span>
                    <span className="text-gray-300">{slot.basePrice.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Dynamique:</span>
                    <span className="text-[#F6B800] font-semibold">{slot.dynamicPrice.toLocaleString()} FCFA</span>
                  </div>
                  {slot.dynamicPrice !== slot.basePrice && (
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Variation:</span>
                      <span className={slot.dynamicPrice > slot.basePrice ? 'text-green-400' : 'text-red-400'}>
                        {slot.dynamicPrice > slot.basePrice ? '+' : ''}
                        {((slot.dynamicPrice - slot.basePrice) / slot.basePrice * 100).toFixed(0)}%
                      </span>
                    </div>
                  )}
                </div>

                {slot.status === 'booked' && (
                  <div className="mt-2 text-center">
                    <Badge variant="outline" className="border-red-500 text-red-400">
                      Réservé
                    </Badge>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Règles de tarification */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-[#F6B800] flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Règles de tarification
            </CardTitle>
            <Button 
              variant="outline" 
              className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
              onClick={() => setIsConfigDialogOpen(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajouter une règle
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {pricingRules.map((rule) => (
              <div
                key={rule.id}
                className={`p-4 rounded-lg border ${
                  rule.active ? 'border-green-500 bg-green-500/5' : 'border-gray-600 bg-gray-700/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-semibold text-[#FFF8F0]">{rule.name}</h4>
                      <Badge
                        className={rule.active ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}
                      >
                        {rule.active ? 'Actif' : 'Inactif'}
                      </Badge>
                      <Badge variant="outline" className="border-gray-600 text-gray-300">
                        {rule.multiplier > 1 ? '+' : ''}{((rule.multiplier - 1) * 100).toFixed(0)}%
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">{rule.description}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-gray-400 hover:text-[#F6B800]"
                      onClick={() => handleToggleRule(rule.id)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-gray-400 hover:text-red-400"
                      onClick={() => handleDeleteRule(rule.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DynamicPricing;
