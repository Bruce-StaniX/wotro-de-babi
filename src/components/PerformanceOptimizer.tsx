
import { useEffect } from 'react';
import { usePerformanceOptimization } from '@/hooks/usePerformanceOptimization';

const PerformanceOptimizer = () => {
  const { measureColdStart, optimizeImages } = usePerformanceOptimization();

  useEffect(() => {
    // Mesurer le cold start
    const coldStartTime = measureColdStart();
    console.log('⚡ Cold start time:', coldStartTime.toFixed(2), 'ms');

    // Optimiser les images au chargement
    optimizeImages();

    // Précharger les ressources critiques
    const preloadCriticalResources = () => {
      const criticalImages = [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop'
      ];

      criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
      });
    };

    preloadCriticalResources();

    // Nettoyer les event listeners inutilisés
    return () => {
      // Cleanup si nécessaire
    };
  }, [measureColdStart, optimizeImages]);

  return null; // Ce composant n'affiche rien
};

export default PerformanceOptimizer;
