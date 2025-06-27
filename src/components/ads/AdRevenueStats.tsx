
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, TrendingUp, Eye, BarChart3 } from 'lucide-react';
import { useAdRevenue } from '@/hooks/useAdRevenue';

const AdRevenueStats = () => {
  const { revenueStats, recentEvents, formatRevenue } = useAdRevenue();

  return (
    <div className="space-y-6">
      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Revenus Totaux
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#F6B800]">
              {formatRevenue(revenueStats.totalRevenue, revenueStats.currency)}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Revenus Aujourd'hui
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">
              {formatRevenue(revenueStats.dailyRevenue, revenueStats.currency)}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Impressions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-400">
              {revenueStats.impressions.toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-gray-400 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              eCPM
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-400">
              {formatRevenue(revenueStats.ecpm, revenueStats.currency)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Événements récents */}
      {recentEvents.length > 0 && (
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#FFF8F0]">Revenus Récents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentEvents.map((event, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <Badge 
                      className={`
                        ${event.adType === 'banner' ? 'bg-blue-500' : ''}
                        ${event.adType === 'interstitial' ? 'bg-green-500' : ''}
                        ${event.adType === 'rewarded' ? 'bg-yellow-500' : ''}
                        ${event.adType === 'native' ? 'bg-purple-500' : ''}
                      `}
                    >
                      {event.adType}
                    </Badge>
                    <span className="text-gray-300 text-sm">
                      {new Date().toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="text-[#F6B800] font-medium">
                    +{formatRevenue(event.revenue, event.currency)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AdRevenueStats;
