
import { environment } from '@/config/environment';

// Only import Capacitor modules when actually needed
let AdMob: any = null;
let Capacitor: any = null;

const loadCapacitorModules = async () => {
  if (!AdMob || !Capacitor) {
    try {
      const capacitorCore = await import('@capacitor/core');
      const admobModule = await import('@capacitor-community/admob');
      Capacitor = capacitorCore.Capacitor;
      AdMob = admobModule.AdMob;
    } catch (error) {
      console.log('Capacitor modules not available:', error);
      return false;
    }
  }
  return true;
};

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
    const modulesLoaded = await loadCapacitorModules();
    if (!modulesLoaded || !Capacitor?.isNativePlatform() || this.isInitialized) return;

    try {
      await AdMob.initialize({
        testingDevices: environment.isDevelopment ? ['YOUR_TEST_DEVICE_ID'] : [],
        initializeForTesting: environment.isDevelopment,
      });

      this.setupRevenueTracking();
      this.isInitialized = true;
      console.log('AdMob initialisé avec succès');
    } catch (error) {
      console.error('Erreur initialisation AdMob:', error);
      throw error;
    }
  }

  private static setupRevenueTracking(): void {
    if (environment.isDevelopment) {
      setInterval(() => {
        const randomRevenue = Math.random() * 0.05;
        const adTypes: ('banner' | 'interstitial' | 'rewarded')[] = ['banner', 'interstitial', 'rewarded'];
        const randomType = adTypes[Math.floor(Math.random() * adTypes.length)];
        
        const revenueEvent: AdRevenueEvent = {
          adUnit: `ca-app-pub-test/${randomType}`,
          adType: randomType,
          revenue: randomRevenue,
          currency: 'USD',
          source: 'admob_test'
        };

        console.log('Revenus AdMob simulés:', revenueEvent);
        this.notifyRevenueCallbacks(revenueEvent);
      }, 30000);
    }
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

  static async showBanner(): Promise<void> {
    const modulesLoaded = await loadCapacitorModules();
    if (!modulesLoaded || !Capacitor?.isNativePlatform()) return;

    try {
      await AdMob.showBanner({
        adId: 'ca-app-pub-test/banner',
        adSize: 'ADAPTIVE_BANNER',
        position: 'BOTTOM_CENTER'
      });
      console.log('Bannière AdMob affichée');
    } catch (error) {
      console.error('Erreur affichage bannière:', error);
    }
  }

  static async hideBanner(): Promise<void> {
    const modulesLoaded = await loadCapacitorModules();
    if (!modulesLoaded || !Capacitor?.isNativePlatform()) return;

    try {
      await AdMob.hideBanner();
    } catch (error) {
      console.error('Erreur masquage bannière:', error);
    }
  }

  static async prepareInterstitial(): Promise<void> {
    const modulesLoaded = await loadCapacitorModules();
    if (!modulesLoaded || !Capacitor?.isNativePlatform()) return;

    try {
      await AdMob.prepareInterstitial({
        adId: 'ca-app-pub-test/interstitial'
      });
      console.log('Publicité interstitielle préparée');
    } catch (error) {
      console.error('Erreur préparation interstitiel:', error);
    }
  }

  static async showInterstitial(): Promise<void> {
    const modulesLoaded = await loadCapacitorModules();
    if (!modulesLoaded || !Capacitor?.isNativePlatform()) return;

    try {
      await AdMob.showInterstitial();
      console.log('Publicité interstitielle affichée');
    } catch (error) {
      console.error('Erreur affichage interstitiel:', error);
    }
  }

  static async prepareRewardedAd(): Promise<void> {
    const modulesLoaded = await loadCapacitorModules();
    if (!modulesLoaded || !Capacitor?.isNativePlatform()) return;

    try {
      await AdMob.prepareRewardedVideoAd({
        adId: 'ca-app-pub-test/rewarded'
      });
      console.log('Publicité récompensée préparée');
    } catch (error) {
      console.error('Erreur préparation publicité récompensée:', error);
    }
  }

  static async showRewardedAd(): Promise<any> {
    const modulesLoaded = await loadCapacitorModules();
    if (!modulesLoaded || !Capacitor?.isNativePlatform()) return null;

    try {
      const result = await AdMob.showRewardedVideoAd();
      console.log('Publicité récompensée affichée:', result);
      return result;
    } catch (error) {
      console.error('Erreur affichage publicité récompensée:', error);
      return null;
    }
  }
}
