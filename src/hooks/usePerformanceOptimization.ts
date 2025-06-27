
import { useEffect, useCallback, useRef } from 'react';
import { useAnalytics } from '@/components/analytics/AnalyticsProvider';

interface PerformanceMetrics {
  recompositionTime: number;
  bundleSize: number;
  coldStartTime: number;
  memoryUsage: number;
}

export const usePerformanceOptimization = () => {
  const { trackPerformance } = useAnalytics();
  const recompositionStart = useRef<number>(0);
  const coldStartTime = useRef<number>(performance.now());

  // Mesurer les temps de recomposition
  const startRecomposition = useCallback(() => {
    recompositionStart.current = performance.now();
  }, []);

  const endRecomposition = useCallback((componentName: string) => {
    const recompositionTime = performance.now() - recompositionStart.current;
    
    // Alerte si recomposition > 3ms
    if (recompositionTime > 3) {
      console.warn(`🚨 Recomposition lente détectée pour ${componentName}: ${recompositionTime.toFixed(2)}ms`);
      trackPerformance(`slow_recomposition_${componentName}`, recompositionTime);
    }
    
    return recompositionTime;
  }, [trackPerformance]);

  // Mesurer le cold start
  const measureColdStart = useCallback(() => {
    const coldStart = performance.now() - coldStartTime.current;
    trackPerformance('cold_start_time', coldStart);
    return coldStart;
  }, [trackPerformance]);

  // Mesurer l'utilisation mémoire
  const measureMemoryUsage = useCallback(() => {
    if ('memory' in performance) {
      const memInfo = (performance as any).memory as {
        usedJSHeapSize: number;
        totalJSHeapSize: number;
        jsHeapSizeLimit: number;
      };
      
      const memoryUsage = {
        used: memInfo.usedJSHeapSize / 1024 / 1024, // MB
        total: memInfo.totalJSHeapSize / 1024 / 1024, // MB
        limit: memInfo.jsHeapSizeLimit / 1024 / 1024, // MB
      };
      
      trackPerformance('memory_usage', memoryUsage.used);
      return memoryUsage;
    }
    return null;
  }, [trackPerformance]);

  // Optimisation automatique des images
  const optimizeImages = useCallback(() => {
    const images = document.querySelectorAll('img');
    images.forEach((img) => {
      if (!img.loading) {
        img.loading = 'lazy';
      }
      if (!img.decoding) {
        img.decoding = 'async';
      }
    });
  }, []);

  // Surveillance continue
  useEffect(() => {
    const interval = setInterval(() => {
      measureMemoryUsage();
      optimizeImages();
    }, 10000); // Toutes les 10 secondes

    return () => clearInterval(interval);
  }, [measureMemoryUsage, optimizeImages]);

  return {
    startRecomposition,
    endRecomposition,
    measureColdStart,
    measureMemoryUsage,
    optimizeImages,
  };
};
