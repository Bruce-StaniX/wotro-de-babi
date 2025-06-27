
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAnalytics } from './AnalyticsProvider';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar
} from 'recharts';
import { 
  TrendingUp, 
  Activity, 
  Users, 
  DollarSign, 
  Clock, 
  AlertTriangle,
  RefreshCw,
  Download,
  Eye
} from 'lucide-react';

interface MetricData {
  timestamp: string;
  responseTime: number;
  errorRate: number;
  conversionRate: number;
  activeUsers: number;
  revenue: number;
}

interface AlertData {
  level: 'info' | 'warning' | 'critical';
  message: string;
  timestamp: string;
  resolved: boolean;
}

export const GrafanaDashboard: React.FC = () => {
  const { getMetrics, track } = useAnalytics();
  const [timeRange, setTimeRange] = useState('1h');
  const [isLive, setIsLive] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Données simulées pour les graphiques temporels
  const [metricsHistory, setMetricsHistory] = useState<MetricData[]>([
    { timestamp: '00:00', responseTime: 450, errorRate: 0.1, conversionRate: 7.2, activeUsers: 150, revenue: 45000 },
    { timestamp: '00:15', responseTime: 520, errorRate: 0.15, conversionRate: 6.8, activeUsers: 180, revenue: 52000 },
    { timestamp: '00:30', responseTime: 380, errorRate: 0.08, conversionRate: 8.1, activeUsers: 220, revenue: 61000 },
    { timestamp: '00:45', responseTime: 410, errorRate: 0.12, conversionRate: 7.5, activeUsers: 190, revenue: 48000 },
    { timestamp: '01:00', responseTime: 590, errorRate: 0.18, conversionRate: 6.2, activeUsers: 160, revenue: 38000 }
  ]);

  const [alerts, setAlerts] = useState<AlertData[]>([
    { level: 'critical', message: 'Temps de réponse > 500ms', timestamp: '01:05', resolved: false },
    { level: 'warning', message: 'Taux de conversion < 8%', timestamp: '00:58', resolved: false },
    { level: 'info', message: 'Pic de trafic détecté', timestamp: '00:30', resolved: true }
  ]);

  // Données pour les graphiques en secteurs
  const trafficSources = [
    { name: 'Organique', value: 45, color: '#F6B800' },
    { name: 'Publicité', value: 30, color: '#10B981' },
    { name: 'Réseaux sociaux', value: 15, color: '#3B82F6' },
    { name: 'Direct', value: 10, color: '#8B5CF6' }
  ];

  const deviceTypes = [
    { name: 'Mobile', value: 65, color: '#F6B800' },
    { name: 'Desktop', value: 25, color: '#10B981' },
    { name: 'Tablet', value: 10, color: '#3B82F6' }
  ];

  // Mise à jour en temps réel
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const currentMetrics = getMetrics();
      const now = new Date();
      const timeString = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

      const newData: MetricData = {
        timestamp: timeString,
        responseTime: currentMetrics.responseTime,
        errorRate: currentMetrics.crashRate * 100,
        conversionRate: currentMetrics.conversionRate,
        activeUsers: Math.floor(Math.random() * 100) + 150,
        revenue: Math.floor(Math.random() * 20000) + 40000
      };

      setMetricsHistory(prev => [...prev.slice(-19), newData]);
      setLastUpdate(now);

      // Simuler de nouvelles alertes
      if (Math.random() < 0.1) { // 10% de chance
        const newAlert: AlertData = {
          level: Math.random() < 0.3 ? 'critical' : Math.random() < 0.6 ? 'warning' : 'info',
          message: `Anomalie détectée à ${timeString}`,
          timestamp: timeString,
          resolved: false
        };
        setAlerts(prev => [newAlert, ...prev.slice(0, 9)]);
      }
    }, 15000); // Mise à jour toutes les 15 secondes

    return () => clearInterval(interval);
  }, [isLive, getMetrics]);

  useEffect(() => {
    track('grafana_dashboard_view', { timeRange });
  }, [track, timeRange]);

  const exportData = () => {
    const dataToExport = {
      metrics: metricsHistory,
      alerts: alerts,
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grafana-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getAlertColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-600';
      case 'warning': return 'bg-yellow-600';
      case 'info': return 'bg-blue-600';
      default: return 'bg-gray-600';
    }
  };

  const currentMetrics = getMetrics();

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#F6B800] flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Dashboard Grafana - Observabilité
              </CardTitle>
              <CardDescription className="text-gray-400">
                Visualisations avancées des métriques système et business
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={isLive ? "default" : "secondary"} className="animate-pulse">
                {isLive ? 'LIVE' : 'PAUSE'}
              </Badge>
              <Button
                onClick={() => setIsLive(!isLive)}
                variant="outline"
                size="sm"
                className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
              >
                <RefreshCw className={`w-4 h-4 mr-1 ${isLive ? 'animate-spin' : ''}`} />
                {isLive ? 'Pause' : 'Start'}
              </Button>
              <Button onClick={exportData} variant="outline" size="sm">
                <Download className="w-4 h-4 mr-1" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Métriques en temps réel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-[#F6B800]" />
              <div>
                <p className="text-sm text-gray-400">Temps de réponse</p>
                <p className="text-2xl font-bold text-white">{currentMetrics.responseTime.toFixed(0)}ms</p>
                <p className="text-xs text-gray-500">Seuil: 500ms</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-sm text-gray-400">Conversion</p>
                <p className="text-2xl font-bold text-white">{currentMetrics.conversionRate.toFixed(1)}%</p>
                <p className="text-xs text-gray-500">Objectif: ≥8%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <div>
                <p className="text-sm text-gray-400">Taux d'erreur</p>
                <p className="text-2xl font-bold text-white">{(currentMetrics.crashRate * 100).toFixed(2)}%</p>
                <p className="text-xs text-gray-500">Seuil: 0.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-sm text-gray-400">Utilisateurs actifs</p>
                <p className="text-2xl font-bold text-white">{metricsHistory[metricsHistory.length - 1]?.activeUsers || 0}</p>
                <p className="text-xs text-gray-500">Temps réel</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="performance" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 bg-gray-800">
          <TabsTrigger value="performance" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Performance
          </TabsTrigger>
          <TabsTrigger value="business" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Business
          </TabsTrigger>
          <TabsTrigger value="traffic" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Trafic
          </TabsTrigger>
          <TabsTrigger value="alerts" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Alertes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Temps de Réponse</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={metricsHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="timestamp" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '6px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="responseTime" 
                      stroke="#F6B800" 
                      fill="#F6B800" 
                      fillOpacity={0.3}
                      name="Temps (ms)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Taux d'Erreur</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={metricsHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="timestamp" stroke="#9CA3AF" />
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
                      dataKey="errorRate" 
                      stroke="#EF4444" 
                      strokeWidth={2}
                      name="Erreurs (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="business" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Conversion & Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={metricsHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="timestamp" stroke="#9CA3AF" />
                    <YAxis yAxisId="left" stroke="#9CA3AF" />
                    <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '6px'
                      }}
                    />
                    <Area 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="conversionRate" 
                      stroke="#10B981" 
                      fill="#10B981" 
                      fillOpacity={0.3}
                      name="Conversion (%)"
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#F6B800" 
                      strokeWidth={2}
                      name="Revenue (FCFA)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Utilisateurs Actifs</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={metricsHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="timestamp" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '6px'
                      }}
                    />
                    <Bar dataKey="activeUsers" fill="#3B82F6" name="Utilisateurs" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="traffic" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Sources de Trafic</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={trafficSources}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {trafficSources.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Types d'Appareils</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadialBarChart cx="50%" cy="50%" innerRadius="10%" outerRadius="80%" data={deviceTypes}>
                    <RadialBar
                      minAngle={15}
                      label={{ position: 'insideStart', fill: '#fff' }}
                      background
                      clockWise
                      dataKey="value"
                    />
                    <Tooltip />
                  </RadialBarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Alertes Système</CardTitle>
              <CardDescription className="text-gray-400">
                Dernière mise à jour: {lastUpdate.toLocaleString()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getAlertColor(alert.level)}`} />
                      <div>
                        <p className="text-white font-medium">{alert.message}</p>
                        <p className="text-xs text-gray-400">{alert.timestamp}</p>
                      </div>
                    </div>
                    <Badge variant={alert.resolved ? "default" : "destructive"}>
                      {alert.resolved ? 'Résolu' : alert.level.toUpperCase()}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
