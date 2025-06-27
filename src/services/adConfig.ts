
export interface AdConfig {
  testIds: {
    banner: string;
    interstitial: string;
    native: string;
    rewarded: string;
  };
  productionIds: {
    banner: string;
    interstitial: string;
    native: string;
    rewarded: string;
  };
  ecpmFloor: number;
  isDevelopment: boolean;
  appId: string;
}

export const adConfig: AdConfig = {
  testIds: {
    banner: 'ca-app-pub-3940256099942544/6300978111',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    native: 'ca-app-pub-3940256099942544/2247696110',
    rewarded: 'ca-app-pub-3940256099942544/5224354917'
  },
  productionIds: {
    banner: import.meta.env.VITE_ADMOB_BANNER_ID || 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',
    interstitial: import.meta.env.VITE_ADMOB_INTERSTITIAL_ID || 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',
    native: import.meta.env.VITE_ADMOB_NATIVE_ID || 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',
    rewarded: import.meta.env.VITE_ADMOB_REWARDED_ID || 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY'
  },
  appId: import.meta.env.VITE_ADMOB_APP_ID || 'ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY',
  ecpmFloor: 0.10, // 0.10 FCFA minimum eCPM
  isDevelopment: import.meta.env.DEV || process.env.NODE_ENV !== 'production'
};

export const getAdUnitId = (adType: 'banner' | 'interstitial' | 'native' | 'rewarded'): string => {
  return adConfig.isDevelopment 
    ? adConfig.testIds[adType] 
    : adConfig.productionIds[adType];
};

export const getAppId = (): string => {
  return adConfig.appId;
};
