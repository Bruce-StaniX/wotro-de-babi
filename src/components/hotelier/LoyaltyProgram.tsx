
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Gift, Users, Star, TrendingUp, Crown, Heart, Award } from 'lucide-react';

interface LoyalClient {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  points: number;
  visits: number;
  totalSpent: number;
  lastVisit: string;
  preferences: string[];
}

interface Reward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  type: 'discount' | 'freebie' | 'upgrade';
  value: string;
  available: boolean;
}

const LoyaltyProgram = () => {
  const [clients, setClients] = useState<LoyalClient[]>([
    {
      id: '1',
      name: 'Client VIP #4520',
      email: 'client****@email.com',
      phone: '+225 07 ** ** ** 89',
      tier: 'platinum',
      points: 2850,
      visits: 23,
      totalSpent: 1750000,
      lastVisit: '2024-01-10',
      preferences: ['Suite Premium', 'Climatisation', 'WiFi Premium']
    },
    {
      id: '2',
      name: 'Client Premium #4521',
      email: 'client****@email.com',
      phone: '+225 05 ** ** ** 34',
      tier: 'gold',
      points: 1420,
      visits: 15,
      totalSpent: 890000,
      lastVisit: '2024-01-12',
      preferences: ['Parking discret', 'Room Service']
    },
    {
      id: '3',
      name: 'Client Fidèle #4522',
      email: 'client****@email.com',
      phone: '+225 01 ** ** ** 67',
      tier: 'silver',
      points: 680,
      visits: 8,
      totalSpent: 420000,
      lastVisit: '2024-01-08',
      preferences: ['WiFi gratuit', 'Petit-déjeuner']
    }
  ]);

  const [rewards, setRewards] = useState<Reward[]>([
    {
      id: '1',
      title: 'Réduction 15%',
      description: 'Réduction sur votre prochaine réservation',
      pointsCost: 500,
      type: 'discount',
      value: '15%',
      available: true
    },
    {
      id: '2',
      title: 'Nuit gratuite',
      description: 'Une nuit offerte après 10 réservations',
      pointsCost: 2000,
      type: 'freebie',
      value: '1 nuit',
      available: true
    },
    {
      id: '3',
      title: 'Surclassement Suite',
      description: 'Upgrade gratuit vers une suite premium',
      pointsCost: 1200,
      type: 'upgrade',
      value: 'Suite Premium',
      available: true
    },
    {
      id: '4',
      title: 'Champagne offert',
      description: 'Bouteille de champagne à l\'arrivée',
      pointsCost: 300,
      type: 'freebie',
      value: 'Champagne',
      available: true
    }
  ]);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'bronze': return 'bg-orange-600';
      case 'silver': return 'bg-gray-400';
      case 'gold': return 'bg-yellow-500';
      case 'platinum': return 'bg-purple-600';
      default: return 'bg-gray-500';
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'bronze': return <Award className="w-4 h-4" />;
      case 'silver': return <Star className="w-4 h-4" />;
      case 'gold': return <Crown className="w-4 h-4" />;
      case 'platinum': return <Heart className="w-4 h-4" />;
      default: return <Award className="w-4 h-4" />;
    }
  };

  const getRewardIcon = (type: string) => {
    switch (type) {
      case 'discount': return <TrendingUp className="w-5 h-5 text-green-400" />;
      case 'freebie': return <Gift className="w-5 h-5 text-blue-400" />;
      case 'upgrade': return <Crown className="w-5 h-5 text-purple-400" />;
      default: return <Gift className="w-5 h-5 text-gray-400" />;
    }
  };

  const sendPersonalizedOffer = (clientId: string) => {
    const client = clients.find(c => c.id === clientId);
    if (client) {
      alert(`Offre personnalisée envoyée à ${client.name}\nBasée sur ses préférences: ${client.preferences.join(', ')}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#F6B800]">Programme de Fidélité</h2>
        <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
          <Gift className="w-4 h-4 mr-2" />
          Créer une offre
        </Button>
      </div>

      <Tabs defaultValue="clients" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-gray-800">
          <TabsTrigger value="clients" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Users className="w-4 h-4 mr-2" />
            Clients Fidèles
          </TabsTrigger>
          <TabsTrigger value="rewards" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Gift className="w-4 h-4 mr-2" />
            Récompenses
          </TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <TrendingUp className="w-4 h-4 mr-2" />
            Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="clients" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map((client) => (
              <Card key={client.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[#FFF8F0]">{client.name}</h3>
                      <p className="text-sm text-gray-400">{client.email}</p>
                    </div>
                    <Badge className={`${getTierColor(client.tier)} text-white`}>
                      <div className="flex items-center space-x-1">
                        {getTierIcon(client.tier)}
                        <span className="capitalize">{client.tier}</span>
                      </div>
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Points</span>
                      <span className="text-[#F6B800] font-bold">{client.points}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Visites</span>
                      <span className="text-[#FFF8F0]">{client.visits}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Total dépensé</span>
                      <span className="text-[#FFF8F0]">{client.totalSpent.toLocaleString()} FCFA</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Dernière visite</span>
                      <span className="text-gray-300">{new Date(client.lastVisit).toLocaleDateString('fr-FR')}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs text-gray-400 mb-2">Préférences:</p>
                    <div className="flex flex-wrap gap-1">
                      {client.preferences.map((pref, index) => (
                        <Badge key={index} variant="outline" className="text-xs border-gray-600 text-gray-300">
                          {pref}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
                      onClick={() => sendPersonalizedOffer(client.id)}
                    >
                      Offre perso
                    </Button>
                    <Button size="sm" className="flex-1 bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                      Historique
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rewards.map((reward) => (
              <Card key={reward.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      {getRewardIcon(reward.type)}
                      <div>
                        <h3 className="text-lg font-semibold text-[#FFF8F0]">{reward.title}</h3>
                        <p className="text-sm text-gray-400">{reward.description}</p>
                      </div>
                    </div>
                    <Badge className={reward.available ? 'bg-green-600' : 'bg-gray-600'}>
                      {reward.available ? 'Actif' : 'Inactif'}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-400">Coût en points</span>
                    <span className="text-[#F6B800] font-bold">{reward.pointsCost} pts</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-400">Valeur</span>
                    <span className="text-[#FFF8F0] font-semibold">{reward.value}</span>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
                    >
                      Modifier
                    </Button>
                    <Button
                      size="sm"
                      className={`flex-1 ${reward.available ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white`}
                    >
                      {reward.available ? 'Désactiver' : 'Activer'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800]">Créer une nouvelle récompense</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Titre</label>
                  <input
                    type="text"
                    placeholder="Ex: Week-end gratuit"
                    className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-[#FFF8F0]"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Coût en points</label>
                  <input
                    type="number"
                    placeholder="1000"
                    className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-[#FFF8F0]"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Type</label>
                  <select className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-[#FFF8F0]">
                    <option value="discount">Réduction</option>
                    <option value="freebie">Gratuit</option>
                    <option value="upgrade">Surclassement</option>
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm text-gray-400 mb-2 block">Description</label>
                <textarea
                  placeholder="Décrivez la récompense..."
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-[#FFF8F0] h-20"
                />
              </div>
              <Button className="mt-4 bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                Créer la récompense
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Clients fidèles</p>
                    <p className="text-2xl font-bold text-[#F6B800]">{clients.length}</p>
                  </div>
                  <Users className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Points distribués</p>
                    <p className="text-2xl font-bold text-[#F6B800]">4,950</p>
                  </div>
                  <Star className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Récompenses utilisées</p>
                    <p className="text-2xl font-bold text-[#F6B800]">28</p>
                  </div>
                  <Gift className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Taux fidélisation</p>
                    <p className="text-2xl font-bold text-[#F6B800]">73%</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800]">Répartition par niveau</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-orange-600 rounded-full"></div>
                    <span className="text-[#FFF8F0]">Bronze</span>
                  </div>
                  <span className="text-[#F6B800] font-semibold">12 clients</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                    <span className="text-[#FFF8F0]">Silver</span>
                  </div>
                  <span className="text-[#F6B800] font-semibold">8 clients</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                    <span className="text-[#FFF8F0]">Gold</span>
                  </div>
                  <span className="text-[#F6B800] font-semibold">5 clients</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                    <span className="text-[#FFF8F0]">Platinum</span>
                  </div>
                  <span className="text-[#F6B800] font-semibold">3 clients</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LoyaltyProgram;
