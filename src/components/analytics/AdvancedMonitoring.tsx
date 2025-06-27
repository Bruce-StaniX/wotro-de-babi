import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePerformanceTracking } from '@/hooks/usePerformanceTracking';
import { useAnalytics } from './AnalyticsProvider';
import { 
  Activity, 
  Cpu, 
  HardDrive, 
  Network, 
  Eye, 
  AlertCircle,
  CheckCircle,
  Clock,
  Zap,
  Globe
} from 'lucide-react';

interface SystemHealth {
  cpu: number;
  memory: number;
  disk: number;
  network: number;
  status: 'healthy' | 'warning' | 'critical';
}

interface WebVital {
  name: string;
  value: number;
  threshold: number;
  status: 'good' | 'needs-improvement' | 'poor';
  unit: string;
}

interface UserExperience {
  pageLoadTime: number;
  timeToInteractive: number;
  cumulativeLayoutShift: number;
  firstContentfulPaint: number;
}

export const AdvancedMonitoring: React.FC = () => {
  const { measureComponentLoad, measureUserAction } = usePerformanceTracking();
  const { track, trackPerformance } = useAnalytics();
  
  const [systemHealth, setSystemHealth] = useState<SystemHealth>({
    cpu: 45,
    memory: 62,
    disk: 28,
    network: 15,
    status: 'healthy'
  });

  const [webVitals, setWebVitals] = useState<WebVital[]>([
    { name: 'LCP', value: 1.2, threshold: 2.5, status: 'good', unit: 's' },
    { name: 'FID', value: 85, threshold: 100, status: 'good', unit: 'ms' },
    { name: 'CLS', value: 0.08, threshold: 0.1, status: 'good', unit: '' },
    { name: 'FCP', value: 1.8, threshold: 1.8, status: 'needs-improvement', unit: 's' },
    { name: 'TTI', value: 3.2, threshold: 3.8, status: 'good', unit: 's' }
  ]);

  const [userExperience, setUserExperience] = useState<UserExperience>({
    pageLoadTime: 1.2,
    timeToInteractive: 3.2,
    cumulativeLayoutShift: 0.08,
    firstContentfulPaint: 1.8
  });

  const [errorStats, setErrorStats] = useState({
    jsErrors: 3,
    networkErrors: 1,
    consoleErrors: 12,
    criticalErrors: 0
  });

  const [realUserMetrics, setRealUserMetrics] = useState({
    avgSessionDuration: 245, // secondes
    bounceRate: 23.5, // pourcentage
    pageViews: 1247,
    uniqueUsers: 892
  });

  // Surveillance en temps réel des Core Web Vitals
  useEffect(() => {
    const measureCoreWebVitals = () => {
      // Largest Contentful Paint (LCP)
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'largest-contentful-paint') {
            const lcp = entry.startTime / 1000; // Convertir en secondes
            trackPerformance('lcp', lcp);
            
            setWebVitals(prev => prev.map(vital =>
              vital.name === 'LCP' 
                ? { ...vital, value: lcp, status: lcp <= 2.5 ? 'good' : lcp <= 4 ? 'needs-improvement' : 'poor' }
                : vital
            ));
          }
        }
      });

      try {
        observer.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (error) {
        console.warn('LCP observation not supported');
      }

      // First Input Delay (FID) - Simulation améliorée
      let fidMeasured = false;
      const measureFID = (event: Event) => {
        if (fidMeasured) return;
        
        const startTime = performance.now();
        setTimeout(() => {
          const fid = performance.now() - startTime;
          trackPerformance('fid', fid);
          
          setWebVitals(prev => prev.map(vital =>
            vital.name === 'FID' 
              ? { ...vital, value: fid, status: fid <= 100 ? 'good' : fid <= 300 ? 'needs-improvement' : 'poor' }
              : vital
          ));
          
          fidMeasured = true;
        }, 0);
      };

      document.addEventListener('click', measureFID, { once: true });
      document.addEventListener('keydown', measureFID, { once: true });

      // Cumulative Layout Shift (CLS)
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'layout-shift' && !(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        }
      });

      try {
        clsObserver.observe({ entryTypes: ['layout-shift'] });
        
        setTimeout(() => {
          trackPerformance('cls', clsValue);
          setWebVitals(prev => prev.map(vital =>
            vital.name === 'CLS' 
              ? { ...vital, value: clsValue, status: clsValue <= 0.1 ? 'good' : clsValue <= 0.25 ? 'needs-improvement' : 'poor' }
              : vital
          ));
        }, 5000);
      } catch (error) {
        console.warn('CLS observation not supported');
      }

      return () => {
        observer.disconnect();
        clsObserver.disconnect();
      };
    };

    const cleanup = measureCoreWebVitals();
    return cleanup;
  }, [trackPerformance]);

  // Surveillance de la santé système (simulation)
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemHealth(prev => {
        const newHealth = {
          cpu: Math.max(10, Math.min(90, prev.cpu + (Math.random() - 0.5) * 10)),
          memory: Math.max(20, Math.min(85, prev.memory + (Math.random() - 0.5) * 8)),
          disk: Math.max(15, Math.min(95, prev.disk + (Math.random() - 0.5) * 5)),
          network: Math.max(5, Math.min(50, prev.network + (Math.random() - 0.5) * 15)),
          status: 'healthy' as 'healthy' | 'warning' | 'critical'
        };

        // Déterminer le statut global
        const maxUsage = Math.max(newHealth.cpu, newHealth.memory, newHealth.disk);
        if (maxUsage > 80) {
          newHealth.status = 'critical';
        } else if (maxUsage > 60) {
          newHealth.status = 'warning';
        }

        return newHealth;
      });

      // Mettre à jour les métriques utilisateur (simulation)
      setRealUserMetrics(prev => ({
        avgSessionDuration: prev.avgSessionDuration + Math.floor((Math.random() - 0.5) * 20),
        bounceRate: Math.max(0, Math.min(100, prev.bounceRate + (Math.random() - 0.5) * 2)),
        pageViews: prev.pageViews + Math.floor(Math.random() * 5),
        uniqueUsers: prev.uniqueUsers + Math.floor(Math.random() * 3)
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Surveillance des erreurs JavaScript
  useEffect(() => {
    const errorHandler = (event: ErrorEvent) => {
      setErrorStats(prev => ({
        ...prev,
        jsErrors: prev.jsErrors + 1,
        criticalErrors: event.error?.stack?.includes('critical') ? prev.criticalErrors + 1 : prev.criticalErrors
      }));
      
      track('js_error', {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
      });
    };

    const unhandledRejectionHandler = (event: PromiseRejectionEvent) => {
      setErrorStats(prev => ({
        ...prev,
        jsErrors: prev.jsErrors + 1
      }));
      
      track('unhandled_promise_rejection', {
        reason: event.reason
      });
    };

    window.addEventListener('error', errorHandler);
    window.addEventListener('unhandledrejection', unhandledRejectionHandler);

    return () => {
      window.removeEventListener('error', errorHandler);
      window.removeEventListener('unhandledrejection', unhandledRejectionHandler);
    };
  }, [track]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-500';
      case 'needs-improvement': return 'text-yellow-500';
      case 'poor': return 'text-red-500';
      case 'healthy': return 'text-green-500';
      case 'warning': return 'text-yellow-500';
      case 'critical': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusBadge = (status: string) => {
    const color = status === 'good' || status === 'healthy' ? 'default' : 
                  status === 'needs-improvement' || status === 'warning' ? 'secondary' : 'destructive';
    return <Badge variant={color}>{status}</Badge>;
  };

  const runPerformanceAudit = measureUserAction('performance_audit', async () => {
    // Simuler un audit de performance
    await new Promise(resolve => setTimeout(resolve, 2000));
    track('performance_audit_completed');
  });

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-[#F6B800] flex items-center">
            <Activity className="w-5 h-5 mr-2" />
            Monitoring Avancé - Core Web Vitals & Système
          </CardTitle>
          <CardDescription className="text-gray-400">
            Surveillance détaillée des performances et de l'expérience utilisateur
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Core Web Vitals */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Zap className="w-5 h-5 mr-2" />
            Core Web Vitals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {webVitals.map((vital) => (
              <div key={vital.name} className="p-4 bg-gray-900 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-300">{vital.name}</span>
                  {getStatusBadge(vital.status)}
                </div>
                <p className="text-2xl font-bold text-white">
                  {vital.value.toFixed(vital.name === 'CLS' ? 3 : vital.unit === 's' ? 1 : 0)}{vital.unit}
                </p>
                <p className="text-xs text-gray-400">
                  Seuil: {vital.threshold}{vital.unit}
                </p>
                <Progress 
                  value={Math.min((vital.value / vital.threshold) * 100, 100)} 
                  className="mt-2 h-2"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Santé du système */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <div className="flex items-center">
              <Cpu className="w-5 h-5 mr-2" />
              Santé du Système
            </div>
            {getStatusBadge(systemHealth.status)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 flex items-center">
                  <Cpu className="w-4 h-4 mr-1" />
                  CPU
                </span>
                <span className="text-sm font-medium text-white">{systemHealth.cpu.toFixed(0)}%</span>
              </div>
              <Progress value={systemHealth.cpu} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 flex items-center">
                  <HardDrive className="w-4 h-4 mr-1" />
                  Mémoire
                </span>
                <span className="text-sm font-medium text-white">{systemHealth.memory.toFixed(0)}%</span>
              </div>
              <Progress value={systemHealth.memory} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 flex items-center">
                  <HardDrive className="w-4 h-4 mr-1" />
                  Disque
                </span>
                <span className="text-sm font-medium text-white">{systemHealth.disk.toFixed(0)}%</span>
              </div>
              <Progress value={systemHealth.disk} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 flex items-center">
                  <Network className="w-4 h-4 mr-1" />
                  Réseau
                </span>
                <span className="text-sm font-medium text-white">{systemHealth.network.toFixed(0)}%</span>
              </div>
              <Progress value={systemHealth.network} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Métriques utilisateur réelles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Eye className="w-5 h-5 mr-2" />
              Expérience Utilisateur
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Temps de chargement moyen</span>
              <span className="text-lg font-bold text-white">{userExperience.pageLoadTime.toFixed(1)}s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Temps d'interactivité</span>
              <span className="text-lg font-bold text-white">{userExperience.timeToInteractive.toFixed(1)}s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Durée de session moyenne</span>
              <span className="text-lg font-bold text-white">{Math.floor(realUserMetrics.avgSessionDuration / 60)}m {realUserMetrics.avgSessionDuration % 60}s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Taux de rebond</span>
              <span className="text-lg font-bold text-white">{realUserMetrics.bounceRate.toFixed(1)}%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Statistiques d'Erreurs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Erreurs JavaScript</span>
              <Badge variant={errorStats.jsErrors > 10 ? "destructive" : "secondary"}>
                {errorStats.jsErrors}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Erreurs réseau</span>
              <Badge variant={errorStats.networkErrors > 5 ? "destructive" : "secondary"}>
                {errorStats.networkErrors}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Erreurs console</span>
              <Badge variant={errorStats.consoleErrors > 20 ? "destructive" : "secondary"}>
                {errorStats.consoleErrors}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Erreurs critiques</span>
              <Badge variant={errorStats.criticalErrors > 0 ? "destructive" : "default"}>
                {errorStats.criticalErrors}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white">Actions de Monitoring</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <Button onClick={runPerformanceAudit} variant="outline" className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black">
              <Activity className="w-4 h-4 mr-2" />
              Audit de Performance
            </Button>
            <Button 
              onClick={() => track('manual_vitals_check')} 
              variant="outline"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Vérifier Core Web Vitals
            </Button>
            <Button 
              onClick={() => track('system_health_check')} 
              variant="outline"
            >
              <Cpu className="w-4 h-4 mr-2" />
              Vérifier Santé Système
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
