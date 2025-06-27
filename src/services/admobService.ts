
import { Capacitor } from '@capacitor/core';
import { 
  AdMob, 
  BannerAdOptions, 
  BannerAdSize, 
  BannerAdPosition,
  InterstitialAdOptions,
  RewardAdOptions,
  AdMobRewardItem,
  AdLoadInfo,
  AdShowInfo
} from '@capacitor-community/admob';
import { adConfig, getAdUnitId, getAppId } from './adConfig';
import { ConsentManager } from './consentManager';
import { ContextualTargeting } from './contextualTargeting';

export interface AdRevenueEvent {
  adUnit: string;
  adType: 'banner' | 'interstitial' | 'native' | 'rewarded';
  revenue: number;
  currency: string;
  source: string;
}

export class AdMobService {
  private static isInitialized = false;
  private static revenueCallbacks: ((event: AdRevenueEvent) => void)[] = [];

  static async initialize(): Promise<void> {
    if (!Capacitor.isNativePlatform() || this.isInitialized) return;

    try {
      await AdMob.initialize({
        requestTrackingAuthorization: true,
        testingDevices: adConfig.isDevelopment ? ['YOUR_TEST_DEVICE_ID'] : [],
        initializeForTesting: adConfig.isDevelopment,
      });

      // Configurer les listeners de revenus
      this.setupRevenueTracking();
      
      this.isInitialized = true;
      console.log('AdMob initialisé avec succès');
    } catch (error) {
      console.error('Erreur initialisation AdMob:', error);
      throw error;
    }
  }

  private static setupRevenueTracking(): void {
    // Listener pour les impressions payées (revenus)
    AdMob.addListener('onPaidEvent', (info: any) => {
      const revenueEvent: AdRevenueEvent = {
        adUnit: info.adUnitId,
        adType: this.getAdTypeFromUnitId(info.adUnitId),
        revenue: info.revenue?.valueMicros ? info.revenue.valueMicros / 1000000 : 0,
        currency: info.revenue?.currencyCode || 'USD',
        source: 'admob'
      };

      console.log('Revenus AdMob générés:', revenueEvent);
      this.notifyRevenueCallbacks(revenueEvent);
    });
  }

  private static getAdTypeFromUnitId(unitId: string): 'banner' | 'interstitial' | 'native' | 'rewarded' {
    if (unitId.includes('banner') || unitId === getAdUnitId('banner')) return 'banner';
    if (unitId.includes('interstitial') || unitId === getAdUnitId('interstitial')) return 'interstitial';
    if (unitId.includes('rewarded') || unitId === getAdUnitId('rewarded')) return 'rewarded';
    return 'native';
  }

  static onRevenueGenerated(callback: (event: AdRevenueEvent) => void): void {
    this.revenueCallbacks.push(callback);
  }

  private static notifyRevenueCallbacks(event: AdRevenueEvent): void {
    this.revenueCallbacks.forEach(callback => {
      try {
        callback(event);
      } catch (error) {
        console.error('Erreur callback revenus:', error);
      }
    });
  }

  static async showBanner(options?: Partial<BannerAdOptions>): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    const consent = await ConsentManager.getConsentStatus();
    
    const bannerOptions: BannerAdOptions = {
      adId: getAdUnitId('banner'),
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      npa: !consent?.personalizedAds,
      ...options
    };

    try {
      await AdMob.showBanner(bannerOptions);
      console.log('Bannière AdMob affichée');
    } catch (error) {
      console.error('Erreur affichage bannière:', error);
      throw error;
    }
  }

  static async hideBanner(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    try {
      await AdMob.hideBanner();
    } catch (error) {
      console.error('Erreur masquage bannière:', error);
    }
  }

  static async prepareInterstitial(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    const consent = await ConsentManager.getConsentStatus();
    
    const options: InterstitialAdOptions = {
      adId: getAdUnitId('interstitial'),
      npa: !consent?.personalizedAds
    };

    try {
      await AdMob.prepareInterstitial(options);
      console.log('Interstitiel AdMob préparé');
    } catch (error) {
      console.error('Erreur préparation interstitiel:', error);
      throw error;
    }
  }

  static async showInterstitial(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    try {
      await AdMob.showInterstitial();
      console.log('Interstitiel AdMob affiché');
    } catch (error) {
      console.error('Erreur affichage interstitiel:', error);
      throw error;
    }
  }

  static async prepareRewardedAd(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    const consent = await ConsentManager.getConsentStatus();
    
    const options: RewardAdOptions = {
      adId: getAdUnitId('rewarded'),
      npa: !consent?.personalizedAds
    };

    try {
      await AdMob.prepareRewardVideoAd(options);
      console.log('Publicité récompensée préparée');
    } catch (error) {
      console.error('Erreur préparation publicité récompensée:', error);
      throw error;
    }
  }

  static async showRewardedAd(): Promise<AdMobRewardItem | null> {
    if (!Capacitor.isNativePlatform()) return null;

    try {
      const result = await AdMob.showRewardVideoAd();
      console.log('Publicité récompensée affichée, récompense:', result);
      return result;
    } catch (error) {
      console.error('Erreur affichage publicité récompensée:', error);
      throw error;
    }
  }

  static async setTargetingData(data: any): Promise<void> {
    try {
      await ContextualTargeting.setTargetingData(data);
    } catch (error) {
      console.error('Erreur configuration ciblage:', error);
    }
  }
}
