
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Eye,
  Calendar,
  DollarSign,
  TrendingUp,
  Users,
  Star,
  MapPin,
  Clock,
  MessageSquare
} from 'lucide-react';

interface HotelierStatsProps {
  stats: {
    totalViews: number;
    totalBookings: number;
    revenue: number;
    averageRating: number;
    conversionRate: number;
  };
}

const HotelierStats: React.FC<HotelierStatsProps> = ({ stats }) => {
  return (
    <div className="space-y-6">
      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Vues totales</p>
                <p className="text-2xl font-bold text-[#F6B800]">{stats.totalViews.toLocaleString()}</p>
                <p className="text-xs text-green-400 mt-1">+12% ce mois</p>
              </div>
              <Eye className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Réservations</p>
                <p className="text-2xl font-bold text-[#F6B800]">{stats.totalBookings}</p>
                <p className="text-xs text-green-400 mt-1">+8% ce mois</p>
              </div>
              <Calendar className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Revenus</p>
                <p className="text-2xl font-bold text-[#F6B800]">{stats.revenue.toLocaleString()} FCFA</p>
                <p className="text-xs text-green-400 mt-1">+15% ce mois</p>
              </div>
              <DollarSign className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Note moyenne</p>
                <p className="text-2xl font-bold text-[#F6B800]">{stats.averageRating}/5</p>
                <p className="text-xs text-green-400 mt-1">+0.2 ce mois</p>
              </div>
              <Star className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Taux conversion</p>
                <p className="text-2xl font-bold text-[#F6B800]">{stats.conversionRate}%</p>
                <p className="text-xs text-green-400 mt-1">+1.2% ce mois</p>
              </div>
              <TrendingUp className="w-8 h-8 text-red-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activité récente */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Activité récente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-700 pb-2">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-green-400" />
                  <div>
                    <p className="text-sm text-[#FFF8F0]">Nouvelle réservation</p>
                    <p className="text-xs text-gray-400">Villa Prestige Cocody</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">Il y a 2h</span>
              </div>
              
              <div className="flex items-center justify-between border-b border-gray-700 pb-2">
                <div className="flex items-center space-x-3">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <div>
                    <p className="text-sm text-[#FFF8F0]">Nouvel avis client</p>
                    <p className="text-xs text-gray-400">5 étoiles - "Excellent service"</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">Il y a 4h</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <MessageSquare className="w-4 h-4 text-blue-400" />
                  <div>
                    <p className="text-sm text-[#FFF8F0]">Nouveau message</p>
                    <p className="text-xs text-gray-400">Client anonyme #4532</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">Il y a 6h</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              Performance par établissement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#FFF8F0]">Villa Prestige Cocody</p>
                  <p className="text-xs text-gray-400">45 réservations ce mois</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-green-400">+18%</p>
                  <p className="text-xs text-gray-400">4.7/5</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#FFF8F0]">Relax Inn Plateau</p>
                  <p className="text-xs text-gray-400">32 réservations ce mois</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-green-400">+12%</p>
                  <p className="text-xs text-gray-400">4.2/5</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#FFF8F0]">Suite Executive Marcory</p>
                  <p className="text-xs text-gray-400">28 réservations ce mois</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-yellow-400">+5%</p>
                  <p className="text-xs text-gray-400">4.5/5</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HotelierStats;
