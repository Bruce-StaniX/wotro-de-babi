
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

interface BundleMetrics {
  totalSize: number;
  gzippedSize: number;
  chunkSizes: { name: string; size: number }[];
  unusedCode: number;
  duplicateCode: number;
}

const BundleAnalyzer = () => {
  const [metrics, setMetrics] = useState<BundleMetrics | null>(null);
  const [isOptimized, setIsOptimized] = useState(false);

  useEffect(() => {
    // Simulation des métriques de bundle
    const simulateMetrics = () => {
      const mockMetrics: BundleMetrics = {
        totalSize: 1200000, // 1.2MB
        gzippedSize: 350000, // 350KB
        chunkSizes: [
          { name: 'main', size: 450000 },
          { name: 'vendor', size: 600000 },
          { name: 'hotels', size: 150000 }
        ],
        unusedCode: 85000,
        duplicateCode: 35000
      };
      setMetrics(mockMetrics);
      setIsOptimized(mockMetrics.gzippedSize < 500000); // < 500KB optimisé
    };

    simulateMetrics();
  }, []);

  const formatSize = (bytes: number) => {
    const kb = bytes / 1024;
    const mb = kb / 1024;
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${kb.toFixed(0)} KB`;
  };

  const getOptimizationStatus = (size: number, threshold: number) => {
    if (size < threshold * 0.8) return { status: 'excellent', color: 'bg-green-500' };
    if (size < threshold) return { status: 'good', color: 'bg-yellow-500' };
    return { status: 'needs-optimization', color: 'bg-red-500' };
  };

  if (!metrics) return null;

  const bundleStatus = getOptimizationStatus(metrics.gzippedSize, 500000);
  const compressionRatio = ((metrics.totalSize - metrics.gzippedSize) / metrics.totalSize * 100);

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-[#FFF8F0]">
            <TrendingUp className="w-5 h-5" />
            Bundle Analysis
            {isOptimized ? (
              <Badge className="bg-green-500 text-white">
                <CheckCircle className="w-3 h-3 mr-1" />
                Optimized
              </Badge>
            ) : (
              <Badge className="bg-yellow-500 text-black">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Needs Optimization
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Taille totale vs gzippée */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-300">Total Size</span>
                <span className="text-[#FFF8F0]">{formatSize(metrics.totalSize)}</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-300">Gzipped Size</span>
                <span className="text-[#FFF8F0]">{formatSize(metrics.gzippedSize)}</span>
              </div>
              <Progress value={35} className="h-2" />
            </div>
          </div>

          {/* Ratio de compression */}
          <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
            <span className="text-gray-300">Compression Ratio</span>
            <span className="font-semibold text-[#F6B800]">{compressionRatio.toFixed(1)}%</span>
          </div>

          {/* Analyse des chunks */}
          <div className="space-y-3">
            <h4 className="font-medium text-[#FFF8F0]">Chunk Analysis</h4>
            {metrics.chunkSizes.map((chunk) => (
              <div key={chunk.name} className="flex items-center justify-between">
                <span className="text-gray-300 capitalize">{chunk.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[#FFF8F0]">{formatSize(chunk.size)}</span>
                  <div className={`w-2 h-2 rounded-full ${getOptimizationStatus(chunk.size, 300000).color}`} />
                </div>
              </div>
            ))}
          </div>

          {/* Optimisation suggestions */}
          <div className="space-y-2">
            <h4 className="font-medium text-[#FFF8F0]">Optimization Opportunities</h4>
            <div className="text-sm text-gray-300 space-y-1">
              <div>• Unused code: {formatSize(metrics.unusedCode)}</div>
              <div>• Duplicate code: {formatSize(metrics.duplicateCode)}</div>
              <div>• Potential savings: {formatSize(metrics.unusedCode + metrics.duplicateCode)}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BundleAnalyzer;
