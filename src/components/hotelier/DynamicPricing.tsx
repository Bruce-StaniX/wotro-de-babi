
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, TrendingUp, Settings, Plus, Edit, Trash2 } from 'lucide-react';

const DynamicPricing = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedHotel, setSelectedHotel] = useState('1');

  const hotels = [
    { id: '1', name: 'Villa Prestige Cocody', basePrice: 15000 },
    { id: '2', name: 'Relax Inn Plateau', basePrice: 12000 }
  ];

  const pricingRules = [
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
  ];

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#F6B800]">Tarification Dynamique</h2>
          <p className="text-gray-400">Optimisez vos prix en temps réel selon la demande</p>
        </div>
        <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
          <Settings className="w-4 h-4 mr-2" />
          Configurer les règles
        </Button>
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
            <Button variant="outline" className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black">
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
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-[#F6B800]">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-400">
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
