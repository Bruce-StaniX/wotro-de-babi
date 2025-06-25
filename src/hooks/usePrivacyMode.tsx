
import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

export type PrivacyMode = 'normal' | 'discrete' | 'private';

interface PrivacySettings {
  mode: PrivacyMode;
  sessionTimeout: number; // en minutes
  autoWipe: boolean;
}

export const usePrivacyMode = () => {
  const [privacyMode, setPrivacyMode] = useState<PrivacyMode>('normal');
  const [sessionTimer, setSessionTimer] = useState<NodeJS.Timeout | null>(null);

  // Charger le mode depuis le storage approprié
  useEffect(() => {
    const savedMode = localStorage.getItem('wotro_privacy_mode') as PrivacyMode;
    if (savedMode && savedMode !== 'private') {
      setPrivacyMode(savedMode);
    }
  }, []);

  // Gestion du timer de session pour le mode privé
  const startPrivateSession = useCallback((timeoutMinutes: number = 30) => {
    if (sessionTimer) {
      clearTimeout(sessionTimer);
    }

    const timer = setTimeout(() => {
      toast.warning('Session privée expirée. Nettoyage automatique en cours...');
      wipePrivateData();
      setPrivacyMode('normal');
    }, timeoutMinutes * 60 * 1000);

    setSessionTimer(timer);
  }, [sessionTimer]);

  // Nettoyage des données privées
  const wipePrivateData = useCallback(() => {
    // Nettoyer sessionStorage
    sessionStorage.clear();
    
    // Nettoyer les données temporaires en mémoire
    const tempKeys = Object.keys(localStorage).filter(key => 
      key.startsWith('wotro_temp_') || key.startsWith('wotro_private_')
    );
    tempKeys.forEach(key => localStorage.removeItem(key));

    toast.success('Données privées nettoyées avec succès');
  }, []);

  // Changer de mode
  const setMode = useCallback((newMode: PrivacyMode) => {
    // Nettoyer l'ancien mode si nécessaire
    if (privacyMode === 'private') {
      wipePrivateData();
      if (sessionTimer) {
        clearTimeout(sessionTimer);
        setSessionTimer(null);
      }
    }

    setPrivacyMode(newMode);

    // Configuration du nouveau mode
    switch (newMode) {
      case 'normal':
        localStorage.setItem('wotro_privacy_mode', 'normal');
        break;
      case 'discrete':
        localStorage.setItem('wotro_privacy_mode', 'discrete');
        toast.info('Mode couple discret activé');
        break;
      case 'private':
        localStorage.removeItem('wotro_privacy_mode');
        startPrivateSession();
        toast.warning('Mode privé activé. Session limitée à 30 minutes.');
        break;
    }
  }, [privacyMode, sessionTimer, wipePrivateData, startPrivateSession]);

  // Nettoyage au démontage
  useEffect(() => {
    return () => {
      if (sessionTimer) {
        clearTimeout(sessionTimer);
      }
      if (privacyMode === 'private') {
        wipePrivateData();
      }
    };
  }, [sessionTimer, privacyMode, wipePrivateData]);

  return {
    privacyMode,
    setMode,
    wipePrivateData,
    isPrivate: privacyMode === 'private',
    isDiscrete: privacyMode === 'discrete',
    isNormal: privacyMode === 'normal'
  };
};
