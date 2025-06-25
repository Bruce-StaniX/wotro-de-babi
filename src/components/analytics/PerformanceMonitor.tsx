
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAnalytics } from './AnalyticsProvider';
import { 
  Activity, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Users, 
  DollarSign,
  Target,
  Bug
} from 'lucide-react';

export const PerformanceMonitor: React.FC = () => {
  const { getMetrics, track } = useAnalytics();
  const [metrics, setMetrics] = useState(getMetrics());
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Mise à jour des métriques toutes les 5 secondes
    const interval = setInterval(() => {
      setMetrics(getMetrics());
    }, 5000);

    // Track de l'ouverture du monitor
    if (isVisible) {
      track('performance_monitor_view');
    }

    return () => clearInterval(interval);
  }, [getMetrics, track, isVisible]);

  const getStatusColor = (value: number, threshold: number, inverse: boolean = false) => {
    if (inverse) {
      return value <= threshold ? 'text-green-500' : 'text-red-500';
    }
    return value >= threshold ? 'text-green-500' : 'text-red-500';
  };

  const getStatusBadge = (value: number, threshold: number, inverse: boolean = false) => {
    const isGood = inverse ? value <= threshold : value >= threshold;
    return (
      <Badge variant={isGood ? "default" : "destructive"} className={isGood ? "bg-green-600" : ""}>
        {isGood ? "Excellent" : "À améliorer"}
      </Badge>
    );
  };

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsVisible(true)}
          className="bg-[#F6B800] text-black p-3 rounded-full shadow-lg hover:bg-[#E5A500] transition-colors"
          title="Ouvrir le moniteur de performance"
        >
          <Activity className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96">
      <Card className="bg-gray-800 border-gray-700 shadow-2xl">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-lg text-[#F6B800] flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Performance Monitor
          </CardTitle>
          <button
            onClick={() => setIsVisible(false)}
            className="text-gray-400 hover:text-white text-xl"
          >
            ×
          </button>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Taux de conversion */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#F6B800]" />
                <span className="text-sm text-gray-300">Taux de conversion</span>
              </div>
              {getStatusBadge(metrics.conversionRate, 8)}
            </div>
            <div className="flex items-center justify-between">
              <Progress value={metrics.conversionRate} className="flex-1 mr-2" />
              <span className={`text-sm font-bold ${getStatusColor(metrics.conversionRate, 8)}`}>
                {metrics.conversionRate.toFixed(1)}%
              </span>
            </div>
            <p className="text-xs text-gray-500">Objectif: ≥ 8%</p>
          </div>

          {/* Temps de réponse */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F6B800]" />
                <span className="text-sm text-gray-300">Temps de réponse</span>
              </div>
              {getStatusBadge(metrics.responseTime, 500, true)}
            </div>
            <div className="flex items-center justify-between">
              <Progress value={Math.min((metrics.responseTime / 1000) * 100, 100)} className="flex-1 mr-2" />
              <span className={`text-sm font-bold ${getStatusColor(metrics.responseTime, 500, true)}`}>
                {metrics.responseTime.toFixed(0)}ms
              </span>
            </div>
            <p className="text-xs text-gray-500">Objectif: ≤ 500ms</p>
          </div>

          {/* Taux de crash */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bug className="w-4 h-4 text-[#F6B800]" />
                <span className="text-sm text-gray-300">Taux de crash</span>
              </div>
              {getStatusBadge(metrics.crashRate, 0.2, true)}
            </div>
            <div className="flex items-center justify-between">
              <Progress value={(metrics.crashRate / 0.5) * 100} className="flex-1 mr-2" />
              <span className={`text-sm font-bold ${getStatusColor(metrics.crashRate, 0.2, true)}`}>
                {(metrics.crashRate * 100).toFixed(2)}%
              </span>
            </div>
            <p className="text-xs text-gray-500">Objectif: ≤ 0.2%</p>
          </div>

          {/* Métriques business */}
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-700">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <DollarSign className="w-3 h-3 text-[#F6B800]" />
                <span className="text-xs text-gray-400">CAC</span>
              </div>
              <span className="text-sm font-bold text-white">{metrics.cac.toFixed(0)} XOF</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="w-3 h-3 text-[#F6B800]" />
                <span className="text-xs text-gray-400">LTV</span>
              </div>
              <span className="text-sm font-bold text-white">{metrics.ltv.toFixed(0)} XOF</span>
            </div>
          </div>

          {/* Alertes */}
          {(metrics.responseTime > 500 || metrics.crashRate > 0.2 || metrics.conversionRate < 8) && (
            <div className="flex items-center gap-2 p-2 bg-red-900/20 border border-red-700 rounded">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <span className="text-xs text-red-400">
                Alertes actives - Vérifiez Grafana/Slack
              </span>
            </div>
          )}

          <div className="text-xs text-gray-500 text-center pt-2 border-t border-gray-700">
            OpenTelemetry + Grafana + BigQuery
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
