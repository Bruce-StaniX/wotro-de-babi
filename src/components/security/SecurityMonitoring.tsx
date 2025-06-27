
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, 
  AlertTriangle, 
  Activity, 
  Eye, 
  Users, 
  Globe, 
  Lock,
  RefreshCw,
  TrendingUp,
  Clock
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface SecurityEvent {
  id: string;
  type: 'login_attempt' | 'failed_auth' | 'suspicious_activity' | 'data_access' | 'api_abuse';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  timestamp: string;
  source: string;
  status: 'active' | 'resolved' | 'investigating';
}

interface SecurityMetrics {
  totalEvents: number;
  criticalEvents: number;
  resolvedEvents: number;
  activeThreats: number;
  securityScore: number;
}

export const SecurityMonitoring = () => {
  const [events, setEvents] = useState<SecurityEvent[]>([
    {
      id: '1',
      type: 'failed_auth',
      severity: 'medium',
      description: 'Tentatives de connexion multiples échouées depuis 41.222.XXX.XXX',
      timestamp: new Date(Date.now() - 300000).toISOString(),
      source: '41.222.XXX.XXX',
      status: 'investigating'
    },
    {
      id: '2',
      type: 'suspicious_activity',
      severity: 'high',
      description: 'Accès API anormal - 500 requêtes en 1 minute',
      timestamp: new Date(Date.now() - 600000).toISOString(),
      source: 'API Gateway',
      status: 'active'
    },
    {
      id: '3',
      type: 'data_access',
      severity: 'low',
      description: 'Export de données utilisateur autorisé',
      timestamp: new Date(Date.now() - 900000).toISOString(),
      source: 'Admin Panel',
      status: 'resolved'
    }
  ]);

  const [metrics, setMetrics] = useState<SecurityMetrics>({
    totalEvents: 45,
    criticalEvents: 2,
    resolvedEvents: 38,
    activeThreats: 5,
    securityScore: 87
  });

  const [realTimeData, setRealTimeData] = useState([
    { time: '00:00', threats: 2, events: 12 },
    { time: '04:00', threats: 1, events: 8 },
    { time: '08:00', threats: 4, events: 15 },
    { time: '12:00', threats: 3, events: 11 },
    { time: '16:00', threats: 5, events: 18 },
    { time: '20:00', threats: 2, events: 9 },
  ]);

  const [isMonitoring, setIsMonitoring] = useState(true);

  useEffect(() => {
    if (isMonitoring) {
      const interval = setInterval(() => {
        // Simulation de nouveaux événements en temps réel
        const eventTypes: SecurityEvent['type'][] = ['login_attempt', 'failed_auth', 'suspicious_activity', 'data_access', 'api_abuse'];
        const severities: SecurityEvent['severity'][] = ['low', 'medium', 'high'];
        
        if (Math.random() < 0.3) { // 30% de chance d'ajouter un nouvel événement
          const newEvent: SecurityEvent = {
            id: Date.now().toString(),
            type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
            severity: severities[Math.floor(Math.random() * severities.length)],
            description: `Événement de sécurité détecté - ${Date.now()}`,
            timestamp: new Date().toISOString(),
            source: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.XXX.XXX`,
            status: 'active'
          };
          
          setEvents(prev => [newEvent, ...prev.slice(0, 9)]); // Garder seulement les 10 derniers
          setMetrics(prev => ({
            ...prev,
            totalEvents: prev.totalEvents + 1,
            activeThreats: prev.activeThreats + (newEvent.severity === 'high' ? 1 : 0)
          }));
        }
      }, 10000); // Vérifier toutes les 10 secondes

      return () => clearInterval(interval);
    }
  }, [isMonitoring]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getEventIcon = (type: SecurityEvent['type']) => {
    switch (type) {
      case 'login_attempt': return <Users className="w-4 h-4" />;
      case 'failed_auth': return <Lock className="w-4 h-4" />;
      case 'suspicious_activity': return <AlertTriangle className="w-4 h-4" />;
      case 'data_access': return <Eye className="w-4 h-4" />;
      case 'api_abuse': return <Globe className="w-4 h-4" />;
      default: return <Shield className="w-4 h-4" />;
    }
  };

  const toggleMonitoring = () => {
    setIsMonitoring(!isMonitoring);
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#F6B800] flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Monitoring Sécurité Temps Réel
              </CardTitle>
              <CardDescription className="text-gray-400">
                Surveillance continue des événements de sécurité
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={isMonitoring ? "default" : "secondary"} className="animate-pulse">
                {isMonitoring ? 'ACTIF' : 'INACTIF'}
              </Badge>
              <Button
                onClick={toggleMonitoring}
                variant="outline"
                size="sm"
                className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
              >
                <RefreshCw className={`w-4 h-4 mr-1 ${isMonitoring ? 'animate-spin' : ''}`} />
                {isMonitoring ? 'Arrêter' : 'Démarrer'}
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Métriques de sécurité */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-[#F6B800]" />
              <div>
                <p className="text-sm text-gray-400">Score Sécurité</p>
                <p className="text-2xl font-bold text-white">{metrics.securityScore}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-sm text-gray-400">Événements</p>
                <p className="text-2xl font-bold text-white">{metrics.totalEvents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <div>
                <p className="text-sm text-gray-400">Menaces Actives</p>
                <p className="text-2xl font-bold text-white">{metrics.activeThreats}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-orange-400" />
              <div>
                <p className="text-sm text-gray-400">Critiques</p>
                <p className="text-2xl font-bold text-white">{metrics.criticalEvents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-sm text-gray-400">Résolus</p>
                <p className="text-2xl font-bold text-white">{metrics.resolvedEvents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="realtime" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-gray-800">
          <TabsTrigger value="realtime" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Temps Réel
          </TabsTrigger>
          <TabsTrigger value="events" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Événements
          </TabsTrigger>
          <TabsTrigger value="analytics" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Analytiques
          </TabsTrigger>
        </TabsList>

        <TabsContent value="realtime" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Activité en Temps Réel</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={realTimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="time" stroke="#9CA3AF" />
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
                    dataKey="threats" 
                    stroke="#EF4444" 
                    strokeWidth={2}
                    name="Menaces"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="events" 
                    stroke="#F6B800" 
                    strokeWidth={2}
                    name="Événements"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="space-y-4">
          <div className="space-y-3">
            {events.map((event) => (
              <Card key={event.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      {getEventIcon(event.type)}
                      <span className="font-medium text-white">{event.type.replace('_', ' ').toUpperCase()}</span>
                      <Badge className={`${getSeverityColor(event.severity)} text-white border-0`}>
                        {event.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <Badge variant={event.status === 'resolved' ? 'default' : 'secondary'}>
                      {event.status}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-300 mb-2">{event.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>Source: {event.source}</span>
                    <span>{new Date(event.timestamp).toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Analyse des Menaces</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={[
                  { type: 'Failed Auth', count: 15 },
                  { type: 'API Abuse', count: 8 },
                  { type: 'Suspicious', count: 12 },
                  { type: 'Data Access', count: 6 },
                  { type: 'Login Attempt', count: 4 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="type" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '6px'
                    }}
                  />
                  <Bar dataKey="count" fill="#F6B800" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
