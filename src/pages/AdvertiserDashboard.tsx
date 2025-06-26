
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, BarChart3, Target, DollarSign } from 'lucide-react';

const AdvertiserDashboard = () => {
  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      <header className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-[#F6B800]">Dashboard Annonceur</h1>
          <p className="text-gray-400">Gérez vos campagnes publicitaires</p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-400">Impressions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#F6B800]">12,456</div>
              <p className="text-xs text-green-400">+15.3% vs hier</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-400">Clics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#F6B800]">847</div>
              <p className="text-xs text-green-400">+8.7% vs hier</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-400">CTR</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#F6B800]">6.8%</div>
              <p className="text-xs text-red-400">-2.1% vs hier</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-400">Dépensé</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#F6B800]">25,340 F</div>
              <p className="text-xs text-gray-400">Budget: 50,000 F</p>
            </CardContent>
          </Card>
        </div>

        {/* Actions principales */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
            <Plus className="w-4 h-4 mr-2" />
            Créer une campagne
          </Button>
          <Button variant="outline" className="border-gray-600 text-gray-300">
            <BarChart3 className="w-4 h-4 mr-2" />
            Voir les rapports
          </Button>
          <Button variant="outline" className="border-gray-600 text-gray-300">
            <Target className="w-4 h-4 mr-2" />
            Gérer le ciblage
          </Button>
        </div>

        {/* Liste des campagnes */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle>Campagnes actives</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-gray-400">
              <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">Aucune campagne active</h3>
              <p className="text-sm mb-4">
                Créez votre première campagne pour commencer à promouvoir vos services
              </p>
              <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                <Plus className="w-4 h-4 mr-2" />
                Créer une campagne
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdvertiserDashboard;
