
import { Capacitor } from '@capacitor/core';

export interface ConsentPreferences {
  personalizedAds: boolean;
  analytics: boolean;
  hasConsented: boolean;
  consentDate: Date;
}

const CONSENT_STORAGE_KEY = 'wotro_ad_consent';

export class ConsentManager {
  static async getConsentStatus(): Promise<ConsentPreferences | null> {
    if (!Capacitor.isNativePlatform()) return null;
    
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!stored) return null;
    
    try {
      const parsed = JSON.parse(stored);
      return {
        ...parsed,
        consentDate: new Date(parsed.consentDate)
      };
    } catch {
      return null;
    }
  }

  static async saveConsent(preferences: Omit<ConsentPreferences, 'consentDate'>): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    
    const consentData: ConsentPreferences = {
      ...preferences,
      consentDate: new Date()
    };
    
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consentData));
  }

  static async needsConsent(): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) return false;
    
    const consent = await this.getConsentStatus();
    if (!consent) return true;
    
    // Demander le consentement à nouveau après 1 an
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    
    return consent.consentDate < oneYearAgo;
  }
}
