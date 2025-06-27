
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Zap, 
  Target, 
  Activity,
  ArrowLeft,
  Settings
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import OptimizationDashboard from '@/components/optimization/OptimizationDashboard';
import RecompositionMonitor from '@/components/optimization/RecompositionMonitor';

const OptimizationPage = () => {
  const navigate = useNavigate();
  const [optimizationMode, setOptimizationMode] = useState<'development' | 'production'>('development');

  const optimizationTargets = {
    development: {
      bundleSize: '< 20 MB',
      recomposition: '< 5 ms',
      coldStart: '< 2000 ms',
      memoryUsage: '< 100 MB'
    },
    production: {
      bundleSize: '< 14 MB',
      recomposition: '< 3 ms',
      coldStart: '< 1000 ms',
      memoryUsage: '< 50 MB'
    }
  };

  const currentTargets = optimizationTargets[optimizationMode];

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0]">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(-1)}
                className="text-[#FFF8F0] hover:bg-gray-800"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour
              </Button>
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-[#F6B800]" />
                  Optimisation Performance
                </h1>
                <p className="text-gray-400">
                  Surveillance et optimisation en temps réel
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge 
                className={`cursor-pointer ${
                  optimizationMode === 'development' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-700 text-gray-300'
                }`}
                onClick={() => setOptimizationMode('development')}
              >
                Development
              </Badge>
              <Badge 
                className={`cursor-pointer ${
                  optimizationMode === 'production' 
                    ? 'bg-red-500 text-white' 
                    : 'bg-gray-700 text-gray-300'
                }`}
                onClick={() => setOptimizationMode('production')}
              >
                Production
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Objectifs de performance */}
        <Card className="mb-6 bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#FFF8F0]">
              <Target className="w-5 h-5" />
              Objectifs de Performance - {optimizationMode}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-sm text-gray-400">Bundle Size</div>
                <div className="text-lg font-semibold text-[#F6B800]">
                  {currentTargets.bundleSize}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400">Recomposition</div>
                <div className="text-lg font-semibold text-[#F6B800]">
                  {currentTargets.recomposition}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400">Cold Start</div>
                <div className="text-lg font-semibold text-[#F6B800]">
                  {currentTargets.coldStart}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400">Memory Usage</div>
                <div className="text-lg font-semibold text-[#F6B800]">
                  {currentTargets.memoryUsage}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contenu principal */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-gray-800">
            <TabsTrigger value="dashboard" className="text-[#FFF8F0]">
              <Activity className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="monitor" className="text-[#FFF8F0]">
              <Zap className="w-4 h-4 mr-2" />
              Recomposition Monitor
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <OptimizationDashboard />
          </TabsContent>

          <TabsContent value="monitor">
            <RecompositionMonitor />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default OptimizationPage;
