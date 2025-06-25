
import { useEffect, useCallback } from 'react';
import { useAnalytics } from '@/components/analytics/AnalyticsProvider';

interface PerformanceEntry {
  name: string;
  startTime: number;
  duration: number;
}

export const usePerformanceTracking = () => {
  const { trackPerformance, trackError } = useAnalytics();

  // Mesurer le temps de chargement d'un composant
  const measureComponentLoad = useCallback((componentName: string) => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      trackPerformance(`component_load_${componentName}`, duration);
    };
  }, [trackPerformance]);

  // Mesurer une action utilisateur
  const measureUserAction = useCallback((actionName: string, action: () => Promise<void> | void) => {
    return async () => {
      const startTime = performance.now();
      
      try {
        await action();
        const endTime = performance.now();
        const duration = endTime - startTime;
        trackPerformance(`user_action_${actionName}`, duration);
      } catch (error) {
        const endTime = performance.now();
        const duration = endTime - startTime;
        trackPerformance(`user_action_${actionName}_error`, duration);
        trackError(error as Error, `user_action_${actionName}`);
        throw error;
      }
    };
  }, [trackPerformance, trackError]);

  // Observer les Core Web Vitals
  useEffect(() => {
    if ('web-vital' in window) {
      // Simulation des Core Web Vitals
      const observeWebVitals = () => {
        // LCP (Largest Contentful Paint)
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.entryType === 'largest-contentful-paint') {
              trackPerformance('lcp', entry.startTime);
            }
          }
        });
        
        try {
          observer.observe({ entryTypes: ['largest-contentful-paint'] });
        } catch (error) {
          console.warn('LCP observation not supported');
        }

        // FID (First Input Delay) - Simulation
        const measureFID = () => {
          const startTime = performance.now();
          setTimeout(() => {
            const fid = performance.now() - startTime;
            trackPerformance('fid', fid);
          }, 0);
        };

        document.addEventListener('click', measureFID, { once: true });
        document.addEventListener('keydown', measureFID, { once: true });

        // CLS (Cumulative Layout Shift) - Simulation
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
          
          // Envoyer la valeur CLS après 5 secondes
          setTimeout(() => {
            trackPerformance('cls', clsValue);
          }, 5000);
        } catch (error) {
          console.warn('CLS observation not supported');
        }

        return () => {
          observer.disconnect();
          clsObserver.disconnect();
        };
      };

      const cleanup = observeWebVitals();
      return cleanup;
    }
  }, [trackPerformance]);

  // Observer les erreurs de ressources
  useEffect(() => {
    const handleResourceError = (event: Event) => {
      const target = event.target as HTMLElement;
      if (target && target.tagName) {
        trackError(
          new Error(`Resource failed to load: ${target.tagName}`),
          'resource_error'
        );
      }
    };

    window.addEventListener('error', handleResourceError, true);
    return () => window.removeEventListener('error', handleResourceError, true);
  }, [trackError]);

  return {
    measureComponentLoad,
    measureUserAction
  };
};
