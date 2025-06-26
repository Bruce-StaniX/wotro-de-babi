import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { AdMob, BannerAdOptions, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';
import { getAdUnitId } from '@/services/adConfig';
import { ConsentManager } from '@/services/consentManager';

interface AdSlotProps {
  slot: 'banner' | 'interstitial' | 'native';
  adUnitId?: string;
  onAdLoaded?: () => void;
  onAdFailed?: (error: any) => void;
  onAdClicked?: () => void;
  className?: string;
}

const AdSlot: React.FC<AdSlotProps> = ({
  slot,
  adUnitId,
  onAdLoaded,
  onAdFailed,
  onAdClicked,
  className = ''
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'android') {
      return; // Ignore sur iOS et web
    }

    initializeAd();
  }, [slot, adUnitId]);

  const initializeAd = async () => {
    try {
      const consent = await ConsentManager.getConsentStatus();
      const finalAdUnitId = adUnitId || getAdUnitId(slot);

      if (slot === 'banner') {
        await showBannerAd(finalAdUnitId, consent?.personalizedAds || false);
      } else if (slot === 'interstitial') {
        await loadInterstitialAd(finalAdUnitId, consent?.personalizedAds || false);
      }
    } catch (err) {
      console.error('Erreur initialisation pub:', err);
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
      onAdFailed?.(err);
    }
  };

  const showBannerAd = async (unitId: string, personalized: boolean) => {
    const options: BannerAdOptions = {
      adId: unitId,
      adSize: BannerAdSize.BANNER, // 320x50
      position: BannerAdPosition.BOTTOM_CENTER,
      npa: !personalized, // Non-personalized ads if consent not given
    };

    await AdMob.showBanner(options);
    setIsLoaded(true);
    onAdLoaded?.();
  };

  const loadInterstitialAd = async (unitId: string, personalized: boolean) => {
    const options = {
      adId: unitId,
      npa: !personalized,
    };

    await AdMob.prepareInterstitial(options);
    setIsLoaded(true);
    onAdLoaded?.();
  };

  const showInterstitial = async () => {
    if (slot === 'interstitial' && isLoaded) {
      try {
        await AdMob.showInterstitial();
        onAdClicked?.();
      } catch (err) {
        console.error('Erreur affichage interstitiel:', err);
        onAdFailed?.(err);
      }
    }
  };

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
              <span className="text-xs text-red-300">Erreur pub</span>
            ) : isLoaded ? (
              <div>
                <div className="font-semibold text-sm">Découvrez nos partenaires</div>
                <div className="text-xs">Offres exclusives disponibles</div>
              </div>
            ) : (
              <span className="text-xs">Chargement...</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Pour les interstitiels, on expose la fonction via un ref
  if (slot === 'interstitial') {
    // Stocker la fonction dans une propriété globale pour y accéder depuis l'extérieur
    (window as any).showInterstitialAd = showInterstitial;
  }

  return null;
};

export default AdSlot;
