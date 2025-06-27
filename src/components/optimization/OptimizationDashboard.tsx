
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, Package, Clock, HardDrive } from 'lucide-react';
import BundleAnalyzer from './BundleAnalyzer';
import PerformanceBudget from './PerformanceBudget';
import { usePerformanceOptimization } from '@/hooks/usePerformanceOptimization';

const OptimizationDashboard = () => {
  const [metrics, setMetrics] = useState({
    recompositionTime: 0,
    bundleSize: 0,
    coldStart: 0,
    memoryUsage: 0,
  });
  
  const { measureColdStart, measureMemoryUsage } = usePerformanceOptimization();

  useEffect(() => {
    const updateMetrics = async () => {
      const coldStart = measureColdStart();
      const memory = measureMemoryUsage();
      
      setMetrics({
        recompositionTime: 2.1, // Simulation
        bundleSize: 12.8, // MB
        coldStart,
        memoryUsage: memory?.used || 0,
      });
    };

    updateMetrics();
    const interval = setInterval(updateMetrics, 5000);
    return () => clearInterval(interval);
  }, [measureColdStart, measureMemoryUsage]);

  const getOptimizationStatus = (value: number, threshold: number, unit: string) => {
    const isOptimal = value < threshold;
    return {
      status: isOptimal ? 'optimal' : 'needs-optimization',
      color: isOptimal ? 'bg-green-500' : 'bg-red-500',
      text: isOptimal ? 'Optimal' : 'Needs Optimization',
      value: `${value.toFixed(1)}${unit}`,
      threshold: `${threshold}${unit}`,
    };
  };

  const recompositionStatus = getOptimizationStatus(metrics.recompositionTime, 3, 'ms');
  const bundleStatus = getOptimizationStatus(metrics.bundleSize, 14, 'MB');
  const coldStartStatus = getOptimizationStatus(metrics.coldStart, 1000, 'ms');

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Performance Optimization</h1>
          <Badge className="bg-[#F6B800] text-black">
            Real-time Monitoring
          </Badge>
        </div>

        {/* Métriques clés */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">
                Recomposition Time
              </CardTitle>
              <Activity className="h-4 w-4 text-[#F6B800]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#FFF8F0]">
                {recompositionStatus.value}
              </div>
              <div className="flex items-center justify-between mt-2">
                <Badge className={`${recompositionStatus.color} text-white text-xs`}>
                  {recompositionStatus.text}
                </Badge>
                <span className="text-xs text-gray-400">
                  Target: &lt; {recompositionStatus.threshold}
                </span>
              </div>
              <Progress 
                value={(metrics.recompositionTime / 3) * 100} 
                className="mt-2" 
              />
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">
                Bundle Size
              </CardTitle>
              <Package className="h-4 w-4 text-[#F6B800]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#FFF8F0]">
                {bundleStatus.value}
              </div>
              <div className="flex items-center justify-between mt-2">
                <Badge className={`${bundleStatus.color} text-white text-xs`}>
                  {bundleStatus.text}
                </Badge>
                <span className="text-xs text-gray-400">
                  Target: &lt; {bundleStatus.threshold}
                </span>
              </div>
              <Progress 
                value={(metrics.bundleSize / 14) * 100} 
                className="mt-2" 
              />
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">
                Cold Start
              </CardTitle>
              <Clock className="h-4 w-4 text-[#F6B800]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-[#FFF8F0]">
                {coldStartStatus.value}
              </div>
              <div className="flex items-center justify-between mt-2">
                <Badge className={`${coldStartStatus.color} text-white text-xs`}>
                  {coldStartStatus.text}
                </Badge>
                <span className="text-xs text-gray-400">
                  Target: &lt; {coldStartStatus.threshold}
                </span>
              </div>
              <Progress 
                value={(metrics.coldStart / 1000) * 100} 
                className="mt-2" 
              />
            </CardContent>
          </Card>
        </div>

        {/* Analyse détaillée */}
        <Tabs defaultValue="bundle" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 bg-gray-800">
            <TabsTrigger value="bundle" className="text-[#FFF8F0]">
              Bundle Analysis
            </TabsTrigger>
            <TabsTrigger value="performance" className="text-[#FFF8F0]">
              Performance Budget
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="bundle" className="space-y-4">
            <BundleAnalyzer />
          </TabsContent>
          
          <TabsContent value="performance" className="space-y-4">
            <PerformanceBudget />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default OptimizationDashboard;
