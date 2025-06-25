
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Users, Eye, Calendar, DollarSign } from 'lucide-react';

const HotelierStats = () => {
  const monthlyData = [
    { month: 'Jan', bookings: 23, revenue: 580000, views: 342 },
    { month: 'Fév', bookings: 28, revenue: 720000, views: 445 },
    { month: 'Mar', bookings: 35, revenue: 910000, views: 567 },
    { month: 'Avr', bookings: 42, revenue: 1050000, views: 698 },
    { month: 'Mai', bookings: 38, revenue: 980000, views: 623 },
    { month: 'Juin', bookings: 45, revenue: 1150000, views: 754 }
  ];

  const pieData = [
    { name: 'Réservations à l\'heure', value: 65, color: '#F6B800' },
    { name: 'Réservations nocturnes', value: 35, color: '#4F46E5' }
  ];

  const weeklyData = [
    { day: 'Lun', bookings: 6 },
    { day: 'Mar', bookings: 8 },
    { day: 'Mer', bookings: 12 },
    { day: 'Jeu', bookings: 15 },
    { day: 'Ven', bookings: 22 },
    { day: 'Sam', bookings: 28 },
    { day: 'Dim', bookings: 18 }
  ];

  const chartConfig = {
    bookings: {
      label: "Réservations",
      color: "#F6B800",
    },
    revenue: {
      label: "Revenus",
      color: "#4F46E5",
    },
    views: {
      label: "Vues",
      color: "#10B981",
    },
  };

  return (
    <div className="space-y-6">
      {/* Graphiques principaux */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Évolution des réservations */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Évolution des réservations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px]">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line 
                  type="monotone" 
                  dataKey="bookings" 
                  stroke="#F6B800" 
                  strokeWidth={3}
                  dot={{ fill: '#F6B800', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Revenus mensuels */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] flex items-center">
              <DollarSign className="w-5 h-5 mr-2" />
              Revenus mensuels
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px]">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="revenue" fill="#F6B800" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Répartition des réservations */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Type de réservations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Répartition hebdomadaire */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-[#F6B800] flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Réservations par jour
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px]">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="bookings" fill="#4F46E5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Métriques de performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Taux de conversion</p>
                <p className="text-2xl font-bold text-[#F6B800]">7.1%</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-sm text-green-400">+0.8%</span>
                </div>
              </div>
              <Eye className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Durée moyenne</p>
                <p className="text-2xl font-bold text-[#F6B800]">3.2h</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-sm text-green-400">+0.3h</span>
                </div>
              </div>
              <Calendar className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Taux d'occupation</p>
                <p className="text-2xl font-bold text-[#F6B800]">68%</p>
                <div className="flex items-center mt-1">
                  <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
                  <span className="text-sm text-red-400">-2%</span>
                </div>
              </div>
              <Users className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Revenu moyen</p>
                <p className="text-2xl font-bold text-[#F6B800]">32K</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-sm text-green-400">+5K</span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HotelierStats;
