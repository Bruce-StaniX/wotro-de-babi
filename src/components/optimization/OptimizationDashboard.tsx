
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import BundleAnalyzer from './BundleAnalyzer';
import PerformanceBudget from './PerformanceBudget';
import { Settings, Download, RefreshCw } from 'lucide-react';

const OptimizationDashboard = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    // Simulation de l'analyse
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsAnalyzing(false);
  };

  const handleExportReport = () => {
    // Simulation de l'export
    const report = {
      timestamp: new Date().toISOString(),
      bundleSize: '350KB',
      performanceScore: 85,
      recommendations: [
        'Implement lazy loading for hotel images',
        'Split large components into smaller chunks',
        'Enable gzip compression on server'
      ]
    };
    
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `optimization-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#FFF8F0] p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Optimization Dashboard</h1>
            <p className="text-gray-400 mt-1">
              Monitor and optimize application performance
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={handleRunAnalysis}
              disabled={isAnalyzing}
              className="bg-[#F6B800] text-[#121212] hover:bg-[#F6B800]/90"
            >
              {isAnalyzing ? (
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Settings className="w-4 h-4 mr-2" />
              )}
              {isAnalyzing ? 'Analyzing...' : 'Run Analysis'}
            </Button>
            <Button
              onClick={handleExportReport}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-[#F6B800]">350KB</div>
              <div className="text-sm text-gray-400">Bundle Size (Gzipped)</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-green-400">1.2s</div>
              <div className="text-sm text-gray-400">First Contentful Paint</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-yellow-400">2.8s</div>
              <div className="text-sm text-gray-400">Largest Contentful Paint</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-green-400">85%</div>
              <div className="text-sm text-gray-400">Performance Score</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="bundle" className="space-y-6">
          <TabsList className="bg-gray-800 border-gray-700">
            <TabsTrigger value="bundle" className="text-gray-300 data-[state=active]:text-[#FFF8F0]">
              Bundle Analysis
            </TabsTrigger>
            <TabsTrigger value="performance" className="text-gray-300 data-[state=active]:text-[#FFF8F0]">
              Performance Budget
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="text-gray-300 data-[state=active]:text-[#FFF8F0]">
              Recommendations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bundle" className="space-y-6">
            <BundleAnalyzer />
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <PerformanceBudget />
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#FFF8F0]">Optimization Recommendations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-4 bg-gray-700 rounded-lg">
                    <h4 className="font-medium text-[#F6B800] mb-2">High Priority</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Implement lazy loading for hotel images</li>
                      <li>• Split HotelCard component for better code splitting</li>
                      <li>• Enable React.memo for expensive components</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-gray-700 rounded-lg">
                    <h4 className="font-medium text-yellow-400 mb-2">Medium Priority</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Implement virtual scrolling for hotel lists</li>
                      <li>• Optimize image formats (WebP/AVIF)</li>
                      <li>• Add service worker for caching</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-gray-700 rounded-lg">
                    <h4 className="font-medium text-green-400 mb-2">Low Priority</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Implement preloading for critical routes</li>
                      <li>• Add resource hints (prefetch, preconnect)</li>
                      <li>• Optimize font loading strategy</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default OptimizationDashboard;
