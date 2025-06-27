
import { useState, useEffect } from 'react';
import { AdMobService, AdRevenueEvent } from '@/services/admobService';

export interface AdRevenueStats {
  totalRevenue: number;
  dailyRevenue: number;
  impressions: number;
  ecpm: number;
  currency: string;
}

export const useAdRevenue = () => {
  const [revenueStats, setRevenueStats] = useState<AdRevenueStats>({
    totalRevenue: 0,
    dailyRevenue: 0,
    impressions: 0,
    ecpm: 0,
    currency: 'USD'
  });

  const [recentEvents, setRecentEvents] = useState<AdRevenueEvent[]>([]);

  useEffect(() => {
    // Charger les statistiques depuis le localStorage
    const savedStats = localStorage.getItem('wotro_ad_revenue_stats');
    if (savedStats) {
      try {
        setRevenueStats(JSON.parse(savedStats));
      } catch (error) {
        console.error('Erreur chargement stats revenus:', error);
      }
    }

    // Écouter les nouveaux événements de revenus
    const handleRevenueEvent = (event: AdRevenueEvent) => {
      console.log('Nouveau revenu publicitaire:', event);
      
      setRevenueStats(prev => {
        const newStats = {
          ...prev,
          totalRevenue: prev.totalRevenue + event.revenue,
          dailyRevenue: prev.dailyRevenue + event.revenue,
          impressions: prev.impressions + 1,
          currency: event.currency,
          ecpm: prev.impressions > 0 ? (prev.totalRevenue + event.revenue) / (prev.impressions + 1) * 1000 : event.revenue * 1000
        };

        // Sauvegarder les stats
        localStorage.setItem('wotro_ad_revenue_stats', JSON.stringify(newStats));
        return newStats;
      });

      setRecentEvents(prev => [event, ...prev.slice(0, 9)]); // Garder les 10 derniers
    };

    AdMobService.onRevenueGenerated(handleRevenueEvent);

    return () => {
      // Note: AdMobService ne supporte pas la suppression de listeners pour l'instant
    };
  }, []);

  const resetDailyRevenue = () => {
    setRevenueStats(prev => ({
      ...prev,
      dailyRevenue: 0
    }));
  };

  const formatRevenue = (amount: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 4
    }).format(amount);
  };

  return {
    revenueStats,
    recentEvents,
    resetDailyRevenue,
    formatRevenue
  };
};
