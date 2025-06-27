
import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { AdMobService } from '@/services/admobService';
import { ConsentManager } from '@/services/consentManager';

interface AdSlotProps {
  slot: 'banner' | 'interstitial' | 'native' | 'rewarded';
  adUnitId?: string;
  onAdLoaded?: () => void;
  onAdFailed?: (error: any) => void;
  onAdClicked?: () => void;
  onRewardEarned?: (reward: any) => void;
  className?: string;
  autoShow?: boolean;
}

const AdSlot: React.FC<AdSlotProps> = ({
  slot,
  adUnitId,
  onAdLoaded,
  onAdFailed,
  onAdClicked,
  onRewardEarned,
  className = '',
  autoShow = true
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() === 'ios') {
      return; // Ignore sur iOS et web pour l'instant
    }

    initializeAd();
  }, [slot, adUnitId]);

  const initializeAd = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // S'assurer qu'AdMob est initialisé
      await AdMobService.initialize();

      const consent = await ConsentManager.getConsentStatus();
      console.log('Consentement utilisateur:', consent);

      if (slot === 'banner' && autoShow) {
        await AdMobService.showBanner();
        setIsLoaded(true);
        onAdLoaded?.();
      } else if (slot === 'interstitial') {
        await AdMobService.prepareInterstitial();
        setIsLoaded(true);
        onAdLoaded?.();
      } else if (slot === 'rewarded') {
        await AdMobService.prepareRewardedAd();
        setIsLoaded(true);
        onAdLoaded?.();
      }

    } catch (err) {
      console.error('Erreur initialisation AdMob:', err);
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(errorMessage);
      onAdFailed?.(err);
    } finally {
      setIsLoading(false);
    }
  };

  const showInterstitial = async () => {
    if (slot === 'interstitial' && isLoaded) {
      try {
        await AdMobService.showInterstitial();
        onAdClicked?.();
        // Préparer le prochain interstitiel
        setTimeout(() => AdMobService.prepareInterstitial(), 1000);
      } catch (err) {
        console.error('Erreur affichage interstitiel:', err);
        onAdFailed?.(err);
      }
    }
  };

  const showRewardedAd = async () => {
    if (slot === 'rewarded' && isLoaded) {
      try {
        const reward = await AdMobService.showRewardedAd();
        if (reward) {
          onRewardEarned?.(reward);
        }
        onAdClicked?.();
        // Préparer la prochaine publicité récompensée
        setTimeout(() => AdMobService.prepareRewardedAd(), 1000);
      } catch (err) {
        console.error('Erreur affichage publicité récompensée:', err);
        onAdFailed?.(err);
      }
    }
  };

  // Exposer les fonctions globalement pour l'interstitiel et les récompenses
  useEffect(() => {
    if (slot === 'interstitial') {
      (window as any).showInterstitialAd = showInterstitial;
    } else if (slot === 'rewarded') {
      (window as any).showRewardedAd = showRewardedAd;
    }
  }, [slot, isLoaded]);

  // Pour les bannières, on retourne un espace réservé avec image
  if (slot === 'banner') {
    return (
      <div className={`relative h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg overflow-hidden ${className}`}>
        <img 
          src="https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=800&h=200&fit=crop&auto=format"
          alt="Publicité"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-xs opacity-75 mb-1">Publicité</div>
            {error ? (
              <span className="text-xs text-red-300">Erreur: {error}</span>
            ) : isLoading ? (
              <span className="text-xs">Chargement...</span>
            ) : isLoaded ? (
              <div>
                <div className="font-semibold text-sm">Découvrez nos partenaires</div>
                <div className="text-xs">Offres exclusives disponibles</div>
              </div>
            ) : (
              <span className="text-xs">Initialisation...</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Pour les publicités récompensées
  if (slot === 'rewarded') {
    return (
      <button
        onClick={showRewardedAd}
        disabled={!isLoaded || isLoading}
        className={`bg-[#F6B800] text-black px-4 py-2 rounded-lg font-medium hover:bg-[#F6B800]/90 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        {isLoading ? 'Chargement...' : isLoaded ? '🎁 Regarder pour récompense' : 'Indisponible'}
      </button>
    );
  }

  return null;
};

export default AdSlot;
