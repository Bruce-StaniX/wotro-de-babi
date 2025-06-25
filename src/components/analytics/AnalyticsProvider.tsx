
import React, { createContext, useContext, useEffect, ReactNode } from 'react';

interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp?: number;
}

interface ConversionMetrics {
  cac: number; // Coût d'Acquisition Client
  ltv: number; // Life Time Value
  conversionRate: number;
  crashRate: number;
  responseTime: number;
}

interface AnalyticsContextType {
  track: (event: string, properties?: Record<string, any>) => void;
  trackConversion: (type: 'booking' | 'signup' | 'payment', value: number) => void;
  trackPerformance: (metric: string, value: number) => void;
  trackError: (error: Error, context?: string) => void;
  getMetrics: () => ConversionMetrics;
}

const AnalyticsContext = createContext<AnalyticsContextType | null>(null);

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider');
  }
  return context;
};

interface AnalyticsProviderProps {
  children: ReactNode;
}

export const AnalyticsProvider: React.FC<AnalyticsProviderProps> = ({ children }) => {
  const [metrics, setMetrics] = React.useState<ConversionMetrics>({
    cac: 0,
    ltv: 0,
    conversionRate: 0,
    crashRate: 0,
    responseTime: 0
  });

  // Simulation Firebase Analytics
  const track = (event: string, properties?: Record<string, any>) => {
    console.log('📊 Analytics Event:', { event, properties, timestamp: Date.now() });
    
    // Simulation d'envoi vers Firebase Analytics
    const analyticsEvent: AnalyticsEvent = {
      name: event,
      properties: {
        ...properties,
        user_agent: navigator.userAgent,
        page_url: window.location.href,
        session_id: sessionStorage.getItem('session_id') || 'anonymous'
      },
      timestamp: Date.now()
    };
    
    // Stockage local pour simulation BigQuery
    const events = JSON.parse(localStorage.getItem('analytics_events') || '[]');
    events.push(analyticsEvent);
    localStorage.setItem('analytics_events', JSON.stringify(events.slice(-100))); // Garder les 100 derniers
  };

  const trackConversion = (type: 'booking' | 'signup' | 'payment', value: number) => {
    track('conversion', { type, value, currency: 'XOF' });
    
    // Mise à jour des métriques de conversion
    setMetrics(prev => ({
      ...prev,
      conversionRate: Math.min(prev.conversionRate + 0.1, 100), // Simulation
      ltv: type === 'payment' ? prev.ltv + value : prev.ltv
    }));
  };

  const trackPerformance = (metric: string, value: number) => {
    console.log('⚡ Performance Metric:', { metric, value });
    
    if (metric === 'response_time' && value > 500) {
      // Simulation alerte Slack pour temps de réponse > 500ms
      console.warn('🚨 Alert: Response time exceeded 500ms:', value);
      // Ici, on enverrait une alerte Slack en production
    }
    
    setMetrics(prev => ({
      ...prev,
      responseTime: metric === 'response_time' ? value : prev.responseTime
    }));
  };

  const trackError = (error: Error, context?: string) => {
    console.error('💥 Error tracked:', { error: error.message, context, stack: error.stack });
    
    track('error', {
      message: error.message,
      stack: error.stack,
      context,
      url: window.location.href
    });
    
    // Mise à jour du taux de crash
    setMetrics(prev => ({
      ...prev,
      crashRate: Math.min(prev.crashRate + 0.01, 0.2) // Max 0.2%
    }));
  };

  const getMetrics = (): ConversionMetrics => metrics;

  // Configuration OpenTelemetry simulation
  useEffect(() => {
    // Simulation de collecte de métriques de performance
    const performanceObserver = () => {
      if ('performance' in window) {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        if (navigation) {
          const responseTime = navigation.responseEnd - navigation.requestStart;
          trackPerformance('response_time', responseTime);
        }
      }
    };

    // Observer les erreurs globales
    const errorHandler = (event: ErrorEvent) => {
      trackError(new Error(event.message), 'global_error_handler');
    };

    const unhandledRejectionHandler = (event: PromiseRejectionEvent) => {
      trackError(new Error(event.reason), 'unhandled_promise_rejection');
    };

    window.addEventListener('error', errorHandler);
    window.addEventListener('unhandledrejection', unhandledRejectionHandler);
    
    // Mesurer les performances initiales
    setTimeout(performanceObserver, 1000);

    return () => {
      window.removeEventListener('error', errorHandler);
      window.removeEventListener('unhandledrejection', unhandledRejectionHandler);
    };
  }, []);

  // Simulation de rapport périodique vers BigQuery
  useEffect(() => {
    const interval = setInterval(() => {
      const events = JSON.parse(localStorage.getItem('analytics_events') || '[]');
      if (events.length > 0) {
        console.log('📈 BigQuery Export Simulation:', {
          events_count: events.length,
          metrics,
          timestamp: new Date().toISOString()
        });
      }
    }, 60000); // Toutes les minutes

    return () => clearInterval(interval);
  }, [metrics]);

  const value: AnalyticsContextType = {
    track,
    trackConversion,
    trackPerformance,
    trackError,
    getMetrics
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
};
