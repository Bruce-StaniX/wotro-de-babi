
import { useEffect, useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import { usePerformanceOptimization } from '@/hooks/usePerformanceOptimization';

interface RecompositionEvent {
  component: string;
  time: number;
  timestamp: Date;
  isOptimal: boolean;
}

const RecompositionMonitor = () => {
  const [events, setEvents] = useState<RecompositionEvent[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const { startRecomposition, endRecomposition } = usePerformanceOptimization();
  const monitoringRef = useRef<boolean>(false);

  // Simuler des événements de recomposition
  useEffect(() => {
    if (!isMonitoring) return;

    const simulateRecomposition = () => {
      const components = ['HotelCard', 'SearchSection', 'FilterPanel', 'Header', 'HotelGrid'];
      const randomComponent = components[Math.floor(Math.random() * components.length)];
      
      startRecomposition();
      
      // Simuler un délai de recomposition
      setTimeout(() => {
        const recompositionTime = Math.random() * 8; // 0-8ms
        const time = endRecomposition(randomComponent);
        
        const event: RecompositionEvent = {
          component: randomComponent,
          time: recompositionTime,
          timestamp: new Date(),
          isOptimal: recompositionTime < 3,
        };
        
        setEvents(prev => [event, ...prev.slice(0, 19)]); // Garder les 20 derniers
      }, Math.random() * 100);
    };

    const interval = setInterval(simulateRecomposition, 2000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, [isMonitoring, startRecomposition, endRecomposition]);

  const slowRecompositions = events.filter(e => !e.isOptimal);
  const averageTime = events.length > 0 
    ? events.reduce((sum, e) => sum + e.time, 0) / events.length 
    : 0;

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-[#FFF8F0]">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recomposition Monitor
          </div>
          <div className="flex items-center gap-2">
            <Badge 
              className={`${isMonitoring ? 'bg-green-500' : 'bg-gray-500'} text-white cursor-pointer`}
              onClick={() => setIsMonitoring(!isMonitoring)}
            >
              {isMonitoring ? 'Monitoring' : 'Stopped'}
            </Badge>
            {averageTime > 0 && (
              <Badge className={`${averageTime < 3 ? 'bg-green-500' : 'bg-red-500'} text-white`}>
                Avg: {averageTime.toFixed(1)}ms
              </Badge>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Alerte pour recompositions lentes */}
        {slowRecompositions.length > 0 && (
          <Alert className="border-red-500 bg-red-500/10">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-red-400">
              {slowRecompositions.length} recomposition(s) lente(s) détectée(s) récemment
            </AlertDescription>
          </Alert>
        )}

        {/* Statistiques */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#FFF8F0]">{events.length}</div>
            <div className="text-sm text-gray-400">Total Events</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">
              {events.filter(e => e.isOptimal).length}
            </div>
            <div className="text-sm text-gray-400">Optimal</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">
              {slowRecompositions.length}
            </div>
            <div className="text-sm text-gray-400">Slow</div>
          </div>
        </div>

        {/* Liste des événements récents */}
        <div className="space-y-2 max-h-64 overflow-y-auto">
          <h4 className="font-medium text-[#FFF8F0]">Recent Events</h4>
          {events.length === 0 ? (
            <div className="text-center text-gray-400 py-4">
              {isMonitoring ? 'Monitoring for recompositions...' : 'Start monitoring to see events'}
            </div>
          ) : (
            events.map((event, index) => (
              <div 
                key={index}
                className={`flex items-center justify-between p-2 rounded ${
                  event.isOptimal ? 'bg-green-500/10' : 'bg-red-500/10'
                }`}
              >
                <div className="flex items-center gap-2">
                  {event.isOptimal ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  )}
                  <span className="text-[#FFF8F0] font-medium">{event.component}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm ${event.isOptimal ? 'text-green-400' : 'text-red-400'}`}>
                    {event.time.toFixed(1)}ms
                  </span>
                  <span className="text-xs text-gray-400">
                    {event.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecompositionMonitor;
