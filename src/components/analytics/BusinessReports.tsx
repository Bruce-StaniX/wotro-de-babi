
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAnalytics } from './AnalyticsProvider';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  FunnelChart,
  Funnel
} from 'recharts';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Target, 
  Calendar,
  Download,
  FileText,
  BarChart3,
  PieChart as PieChartIcon
} from 'lucide-react';

interface BusinessMetric {
  period: string;
  revenue: number;
  bookings: number;
  users: number;
  conversionRate: number;
  cac: number;
  ltv: number;
  roi: number;
}

interface FunnelData {
  name: string;
  value: number;
  conversion: number;
}

interface CustomerSegment {
  segment: string;
  users: number;
  revenue: number;
  ltv: number;
  retention: number;
}

export const BusinessReports: React.FC = () => {
  const { getMetrics, track } = useAnalytics();
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedReport, setSelectedReport] = useState('overview');

  // Données business simulées
  const [businessMetrics, setBusinessMetrics] = useState<BusinessMetric[]>([
    { period: 'Lun', revenue: 45000, bookings: 12, users: 156, conversionRate: 7.7, cac: 2500, ltv: 85000, roi: 3.4 },
    { period: 'Mar', revenue: 52000, bookings: 15, users: 189, conversionRate: 7.9, cac: 2300, ltv: 87000, roi: 3.8 },
    { period: 'Mer', revenue: 38000, bookings: 9, users: 142, conversionRate: 6.3, cac: 2800, ltv: 82000, roi: 2.9 },
    { period: 'Jeu', revenue: 61000, bookings: 18, users: 203, conversionRate: 8.9, cac: 2100, ltv: 92000, roi: 4.4 },
    { period: 'Ven', revenue: 58000, bookings: 16, users: 178, conversionRate: 9.0, cac: 2200, ltv: 89000, roi: 4.0 },
    { period: 'Sam', revenue: 72000, bookings: 22, users: 245, conversionRate: 9.0, cac: 1950, ltv: 95000, roi: 4.9 },
    { period: 'Dim', revenue: 65000, bookings: 19, users: 198, conversionRate: 9.6, cac: 2050, ltv: 91000, roi: 4.4 }
  ]);

  const [funnelData, setFunnelData] = useState<FunnelData[]>([
    { name: 'Visiteurs', value: 10000, conversion: 100 },
    { name: 'Pages vues', value: 7500, conversion: 75 },
    { name: 'Recherches', value: 4200, conversion: 42 },
    { name: 'Détails hôtel', value: 2800, conversion: 28 },
    { name: 'Réservations', value: 840, conversion: 8.4 },
    { name: 'Paiements', value: 672, conversion: 6.7 }
  ]);

  const [customerSegments, setCustomerSegments] = useState<CustomerSegment[]>([
    { segment: 'Premium', users: 234, revenue: 156000, ltv: 125000, retention: 85 },
    { segment: 'Business', users: 567, revenue: 298000, ltv: 98000, retention: 72 },
    { segment: 'Leisure', users: 1234, revenue: 389000, ltv: 65000, retention: 58 },
    { segment: 'Budget', users: 890, revenue: 178000, ltv: 35000, retention: 45 }
  ]);

  const [cohortData, setCohortData] = useState([
    { month: 'Jan', month1: 100, month2: 85, month3: 72, month4: 65, month5: 58, month6: 52 },
    { month: 'Fév', month1: 100, month2: 88, month3: 75, month4: 68, month5: 61, month6: 55 },
    { month: 'Mar', month1: 100, month2: 82, month3: 70, month4: 62, month5: 55, month6: 48 },
    { month: 'Avr', month1: 100, month2: 86, month3: 74, month4: 67, month5: 60, month6: 54 },
    { month: 'Mai', month1: 100, month2: 89, month3: 77, month4: 70, month5: 63, month6: 57 },
    { month: 'Jun', month1: 100, month2: 91, month3: 79, month4: 72, month5: 65, month6: 59 }
  ]);

  useEffect(() => {
    track('business_reports_view', { timeRange, selectedReport });
  }, [timeRange, selectedReport, track]);

  // Mise à jour des métriques en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      const currentMetrics = getMetrics();
      
      // Simuler de nouvelles données business
      if (Math.random() < 0.3) { // 30% de chance de mise à jour
        const today = new Date().toLocaleDateString('fr-FR', { weekday: 'short' });
        const todayIndex = businessMetrics.findIndex(m => m.period === today);
        
        if (todayIndex !== -1) {
          setBusinessMetrics(prev => prev.map((metric, index) => 
            index === todayIndex 
              ? { 
                  ...metric, 
                  revenue: metric.revenue + Math.floor(Math.random() * 5000),
                  bookings: metric.bookings + Math.floor(Math.random() * 3),
                  users: metric.users + Math.floor(Math.random() * 20),
                  conversionRate: currentMetrics.conversionRate
                }
              : metric
          ));
        }
      }
    }, 30000); // Mise à jour toutes les 30 secondes

    return () => clearInterval(interval);
  }, [businessMetrics, getMetrics]);

  const generateReport = () => {
    const reportData = {
      metrics: businessMetrics,
      funnel: funnelData,
      segments: customerSegments,
      cohorts: cohortData,
      timeRange,
      generatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `business-report-${timeRange}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    track('business_report_downloaded', { timeRange, reportType: selectedReport });
  };

  const totalRevenue = businessMetrics.reduce((sum, metric) => sum + metric.revenue, 0);
  const totalBookings = businessMetrics.reduce((sum, metric) => sum + metric.bookings, 0);
  const avgConversion = businessMetrics.reduce((sum, metric) => sum + metric.conversionRate, 0) / businessMetrics.length;
  const avgCAC = businessMetrics.reduce((sum, metric) => sum + metric.cac, 0) / businessMetrics.length;

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#F6B800] flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Rapports Business Analytics
              </CardTitle>
              <CardDescription className="text-gray-400">
                Tableaux de bord détaillés pour le pilotage business
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32 bg-gray-700 border-gray-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24h</SelectItem>
                  <SelectItem value="7d">7 jours</SelectItem>
                  <SelectItem value="30d">30 jours</SelectItem>
                  <SelectItem value="90d">90 jours</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={generateReport} variant="outline" size="sm">
                <Download className="w-4 h-4 mr-1" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* KPIs principaux */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-[#F6B800]" />
              <div>
                <p className="text-sm text-gray-400">Revenus totaux</p>
                <p className="text-2xl font-bold text-white">{(totalRevenue / 1000).toFixed(0)}k FCFA</p>
                <p className="text-xs text-green-400">+12.5% vs période précédente</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-sm text-gray-400">Conversion moyenne</p>
                <p className="text-2xl font-bold text-white">{avgConversion.toFixed(1)}%</p>
                <p className="text-xs text-green-400">Objectif: ≥8%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-sm text-gray-400">CAC moyen</p>
                <p className="text-2xl font-bold text-white">{(avgCAC / 1000).toFixed(1)}k FCFA</p>
                <p className="text-xs text-yellow-400">-8.2% vs période précédente</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-sm text-gray-400">Réservations</p>
                <p className="text-2xl font-bold text-white">{totalBookings}</p>
                <p className="text-xs text-green-400">+15.3% vs période précédente</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedReport} onValueChange={setSelectedReport} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 bg-gray-800">
          <TabsTrigger value="overview" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Vue d'ensemble
          </TabsTrigger>
          <TabsTrigger value="funnel" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Entonnoir
          </TabsTrigger>
          <TabsTrigger value="segments" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Segments
          </TabsTrigger>
          <TabsTrigger value="cohorts" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Cohortes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Revenus & Réservations</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={businessMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="period" stroke="#9CA3AF" />
                    <YAxis yAxisId="revenue" stroke="#9CA3AF" />
                    <YAxis yAxisId="bookings" orientation="right" stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '6px'
                      }}
                    />
                    <Area 
                      yAxisId="revenue"
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#F6B800" 
                      fill="#F6B800" 
                      fillOpacity={0.3}
                      name="Revenus (FCFA)"
                    />
                    <Bar 
                      yAxisId="bookings"
                      dataKey="bookings" 
                      fill="#10B981"
                      name="Réservations"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">CAC vs LTV</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={businessMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="period" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '6px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="cac" 
                      stroke="#EF4444" 
                      strokeWidth={2}
                      name="CAC (FCFA)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="ltv" 
                      stroke="#10B981" 
                      strokeWidth={2}
                      name="LTV (FCFA)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="funnel" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Entonnoir de Conversion</CardTitle>
              <CardDescription className="text-gray-400">
                Analyse du parcours utilisateur de la visite à la réservation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {funnelData.map((step, index) => (
                  <div key={step.name} className="flex items-center space-x-4 p-3 bg-gray-900 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white font-medium">{step.name}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-white font-bold">{step.value.toLocaleString()}</span>
                          <Badge>{step.conversion.toFixed(1)}%</Badge>
                        </div>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-3">
                        <div 
                          className="bg-[#F6B800] h-3 rounded-full transition-all duration-300"
                          style={{ width: `${step.conversion}%` }}
                        />
                      </div>
                    </div>
                    {index < funnelData.length - 1 && (
                      <div className="text-gray-400 text-sm">
                        -{((1 - funnelData[index + 1].value / step.value) * 100).toFixed(1)}%
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="segments" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Segments Clients</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={customerSegments}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ segment, users }) => `${segment}: ${users}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="users"
                    >
                      {customerSegments.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#F6B800', '#10B981', '#3B82F6', '#8B5CF6'][index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Performance par Segment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {customerSegments.map((segment, index) => (
                    <div key={segment.segment} className="p-3 bg-gray-900 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-white">{segment.segment}</span>
                        <Badge variant="outline">{segment.users} utilisateurs</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-400">Revenue</p>
                          <p className="text-white font-bold">{(segment.revenue / 1000).toFixed(0)}k</p>
                        </div>
                        <div>
                          <p className="text-gray-400">LTV</p>
                          <p className="text-white font-bold">{(segment.ltv / 1000).toFixed(0)}k</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Rétention</p>
                          <p className="text-white font-bold">{segment.retention}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cohorts" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Analyse de Cohortes - Rétention</CardTitle>
              <CardDescription className="text-gray-400">
                Suivi de la rétention des utilisateurs par mois de première visite
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={cohortData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '6px'
                    }}
                  />
                  <Line type="monotone" dataKey="month1" stroke="#F6B800" name="Mois 1" />
                  <Line type="monotone" dataKey="month2" stroke="#10B981" name="Mois 2" />
                  <Line type="monotone" dataKey="month3" stroke="#3B82F6" name="Mois 3" />
                  <Line type="monotone" dataKey="month4" stroke="#8B5CF6" name="Mois 4" />
                  <Line type="monotone" dataKey="month5" stroke="#F59E0B" name="Mois 5" />
                  <Line type="monotone" dataKey="month6" stroke="#EF4444" name="Mois 6" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
