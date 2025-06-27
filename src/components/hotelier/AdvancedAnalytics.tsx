
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Users, Clock, DollarSign, Target, Calendar, Star } from 'lucide-react';

const AdvancedAnalytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  // Données d'occupation par créneau
  const occupancyData = [
    { hour: '8h', rate: 15, revenue: 45000 },
    { hour: '10h', rate: 25, revenue: 75000 },
    { hour: '12h', rate: 35, revenue: 105000 },
    { hour: '14h', rate: 65, revenue: 195000 },
    { hour: '16h', rate: 80, revenue: 240000 },
    { hour: '18h', rate: 95, revenue: 285000 },
    { hour: '20h', rate: 85, revenue: 255000 },
    { hour: '22h', rate: 45, revenue: 135000 }
  ];

  // Données de comparaison concurrentielle
  const competitorData = [
    { name: 'Villa Prestige', revenue: 2850000, satisfaction: 4.6, bookings: 89 },
    { name: 'Concurrent A', revenue: 2200000, satisfaction: 4.2, bookings: 76 },
    { name: 'Concurrent B', revenue: 1950000, satisfaction: 4.4, bookings: 68 },
    { name: 'Concurrent C', revenue: 2650000, satisfaction: 4.1, bookings: 92 }
  ];

  // Données radar pour performance globale
  const performanceData = [
    { metric: 'Occupation', value: 78, fullMark: 100 },
    { metric: 'Satisfaction', value: 92, fullMark: 100 },
    { metric: 'Conversion', value: 71, fullMark: 100 },
    { metric: 'Fidélisation', value: 65, fullMark: 100 },
    { metric: 'Rentabilité', value: 85, fullMark: 100 },
    { metric: 'Réactivité', value: 88, fullMark: 100 }
  ];

  // Prédictions de demande
  const demandPrediction = [
    { date: '15 Jan', predicted: 25, actual: 23, confidence: 85 },
    { date: '16 Jan', predicted: 32, actual: 28, confidence: 78 },
    { date: '17 Jan', predicted: 28, actual: null, confidence: 82 },
    { date: '18 Jan', predicted: 35, actual: null, confidence: 75 },
    { date: '19 Jan', predicted: 42, actual: null, confidence: 88 },
    { date: '20 Jan', predicted: 38, actual: null, confidence: 80 },
    { date: '21 Jan', predicted: 45, actual: null, confidence: 92 }
  ];

  const chartConfig = {
    revenue: { label: "Revenus", color: "#F6B800" },
    rate: { label: "Taux", color: "#4F46E5" },
    predicted: { label: "Prédit", color: "#10B981" },
    actual: { label: "Réel", color: "#F59E0B" }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#F6B800]">Analytics Avancées</h2>
        <div className="flex space-x-2">
          {['24h', '7d', '30d', '90d'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1 rounded text-sm ${
                selectedPeriod === period
                  ? 'bg-[#F6B800] text-black'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <Tabs defaultValue="occupancy" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-gray-800">
          <TabsTrigger value="occupancy" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Clock className="w-4 h-4 mr-2" />
            Occupation
          </TabsTrigger>
          <TabsTrigger value="competition" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Target className="w-4 h-4 mr-2" />
            Concurrence
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <TrendingUp className="w-4 h-4 mr-2" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="prediction" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Calendar className="w-4 h-4 mr-2" />
            Prédictions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="occupancy" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#F6B800]">Taux d'occupation par créneau</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <BarChart data={occupancyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="hour" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="rate" fill="#F6B800" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#F6B800]">Revenus par créneau</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <LineChart data={occupancyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="hour" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={3} />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Créneau le plus rentable</p>
                    <p className="text-xl font-bold text-[#F6B800]">18h-20h</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Taux moyen</p>
                    <p className="text-xl font-bold text-[#F6B800]">56%</p>
                  </div>
                  <Clock className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Optimisation potentielle</p>
                    <p className="text-xl font-bold text-[#F6B800]">+15%</p>
                  </div>
                  <Target className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Revenus/heure</p>
                    <p className="text-xl font-bold text-[#F6B800]">42K</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="competition" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800]">Comparaison concurrentielle</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[400px]">
                <BarChart data={competitorData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="revenue" fill="#F6B800" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Position marché</p>
                    <p className="text-xl font-bold text-[#F6B800]">#2</p>
                    <p className="text-xs text-green-400">+1 position</p>
                  </div>
                  <Star className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Avantage prix</p>
                    <p className="text-xl font-bold text-[#F6B800]">+8%</p>
                    <p className="text-xs text-green-400">vs moyenne</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Part de marché</p>
                    <p className="text-xl font-bold text-[#F6B800]">23%</p>
                    <p className="text-xs text-green-400">+2% ce mois</p>
                  </div>
                  <Target className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800]">Performance globale</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={performanceData}>
                    <PolarGrid stroke="#374151" />
                    <PolarAngleAxis dataKey="metric" tick={{ fill: '#9CA3AF' }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fill: '#9CA3AF' }} />
                    <Radar name="Performance" dataKey="value" stroke="#F6B800" fill="#F6B800" fillOpacity={0.3} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="prediction" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800]">Prédictions de demande - 7 prochains jours</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <LineChart data={demandPrediction}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="date" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="predicted" stroke="#10B981" strokeWidth={2} strokeDasharray="5 5" />
                  <Line type="monotone" dataKey="actual" stroke="#F59E0B" strokeWidth={3} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-400">Confiance moyenne</p>
                  <p className="text-2xl font-bold text-[#F6B800]">83%</p>
                  <p className="text-xs text-green-400">Très fiable</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-400">Pic prévu</p>
                  <p className="text-2xl font-bold text-[#F6B800]">21 Jan</p>
                  <p className="text-xs text-blue-400">45 réservations</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-400">Recommandation</p>
                  <p className="text-2xl font-bold text-[#F6B800]">+Prix</p>
                  <p className="text-xs text-orange-400">Week-end fort</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdvancedAnalytics;
