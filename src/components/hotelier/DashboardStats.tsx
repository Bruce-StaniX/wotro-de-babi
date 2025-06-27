
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Eye,
  Calendar,
  DollarSign,
  TrendingUp,
  Users
} from 'lucide-react';

interface DashboardStatsProps {
  stats: {
    totalViews: number;
    totalBookings: number;
    revenue: number;
    averageRating: number;
    conversionRate: number;
  };
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Vues totales</p>
              <p className="text-2xl font-bold text-[#F6B800]">{stats.totalViews.toLocaleString()}</p>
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
            </div>
            <TrendingUp className="w-8 h-8 text-purple-400" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Conversion</p>
              <p className="text-2xl font-bold text-[#F6B800]">{stats.conversionRate}%</p>
            </div>
            <Users className="w-8 h-8 text-red-400" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardStats;
