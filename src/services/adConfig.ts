
export interface AdConfig {
  testIds: {
    banner: string;
    interstitial: string;
    native: string;
  };
  productionIds: {
    banner: string;
    interstitial: string;
    native: string;
  };
  ecpmFloor: number;
  isDevelopment: boolean;
}

export const adConfig: AdConfig = {
  testIds: {
    banner: 'ca-app-pub-3940256099942544/6300978111',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    native: 'ca-app-pub-3940256099942544/2247696110'
  },
  productionIds: {
    banner: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY', // À remplacer
    interstitial: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY', // À remplacer
    native: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY' // À remplacer
  },
  ecpmFloor: 0.10, // $0.10 minimum eCPM
  isDevelopment: process.env.NODE_ENV !== 'production'
};

export const getAdUnitId = (adType: 'banner' | 'interstitial' | 'native'): string => {
  return adConfig.isDevelopment 
    ? adConfig.testIds[adType] 
    : adConfig.productionIds[adType];
};
