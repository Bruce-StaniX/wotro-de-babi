
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { ConsentManager, ConsentPreferences } from '@/services/consentManager';
import ConsentBanner from '@/components/ads/ConsentBanner';

interface ConsentContextType {
  consent: ConsentPreferences | null;
  showBanner: boolean;
  updateConsent: (preferences: Partial<ConsentPreferences>) => Promise<void>;
}

const ConsentContext = createContext<ConsentContextType | null>(null);

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [consent, setConsent] = useState<ConsentPreferences | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    initializeConsent();
  }, []);

  const initializeConsent = async () => {
    if (!Capacitor.isNativePlatform()) return;

    try {
      const needsConsent = await ConsentManager.needsConsent();
      if (needsConsent) {
        setShowBanner(true);
      } else {
        const existingConsent = await ConsentManager.getConsentStatus();
        setConsent(existingConsent);
      }
    } catch (error) {
      console.error('Erreur initialisation consentement:', error);
    }
  };

  const updateConsent = async (preferences: Partial<ConsentPreferences>) => {
    const updatedConsent = { ...consent, ...preferences } as ConsentPreferences;
    await ConsentManager.saveConsent(updatedConsent);
    setConsent(updatedConsent);
  };

  const handleConsentGiven = async () => {
    setShowBanner(false);
    const newConsent = await ConsentManager.getConsentStatus();
    setConsent(newConsent);
  };

  return (
    <ConsentContext.Provider value={{ consent, showBanner, updateConsent }}>
      {children}
      {showBanner && <ConsentBanner onConsentGiven={handleConsentGiven} />}
    </ConsentContext.Provider>
  );
};

export const useConsent = () => {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error('useConsent must be used within ConsentProvider');
  }
  return context;
};
