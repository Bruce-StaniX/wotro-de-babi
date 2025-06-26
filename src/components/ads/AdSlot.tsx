
import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { AdMob, BannerAdOptions, InterstitialAdOptions, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';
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
    const options: InterstitialAdOptions = {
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

  // Pour les bannières, on retourne un espace réservé
  if (slot === 'banner') {
    return (
      <div className={`h-12 bg-gray-100 flex items-center justify-center ${className}`}>
        {error ? (
          <span className="text-xs text-red-500">Erreur pub</span>
        ) : isLoaded ? (
          <span className="text-xs text-gray-500">Publicité</span>
        ) : (
          <span className="text-xs text-gray-400">Chargement...</span>
        )}
      </div>
    );
  }

  // Pour les interstitiels, on expose la fonction show
  if (slot === 'interstitial') {
    // Attacher la fonction au composant parent via une ref ou callback
    React.useImperativeHandle(React.forwardRef(() => null), () => ({
      show: showInterstitial
    }));
  }

  return null;
};

export default AdSlot;
