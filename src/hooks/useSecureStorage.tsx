
import { useState, useEffect, useCallback } from 'react';
import CryptoJS from 'crypto-js';

// Clé de chiffrement dérivée de l'empreinte du navigateur
const getEncryptionKey = (): string => {
  const fingerprint = [
    navigator.userAgent,
    navigator.language,
    screen.width + 'x' + screen.height,
    new Date().getTimezoneOffset(),
    navigator.platform
  ].join('|');
  
  return CryptoJS.SHA256(fingerprint).toString();
};

interface SecureStorageOptions {
  encrypt?: boolean;
  expiresIn?: number; // en minutes
  storage?: 'localStorage' | 'sessionStorage';
}

export const useSecureStorage = <T>(
  key: string,
  initialValue: T,
  options: SecureStorageOptions = {}
) => {
  const {
    encrypt = true,
    expiresIn,
    storage = 'localStorage'
  } = options;

  const storageObject = storage === 'localStorage' ? localStorage : sessionStorage;
  const encryptionKey = getEncryptionKey();

  // Fonction pour chiffrer les données
  const encryptData = useCallback((data: any): string => {
    if (!encrypt) return JSON.stringify(data);
    
    const jsonData = JSON.stringify(data);
    return CryptoJS.AES.encrypt(jsonData, encryptionKey).toString();
  }, [encrypt, encryptionKey]);

  // Fonction pour déchiffrer les données
  const decryptData = useCallback((encryptedData: string): any => {
    if (!encrypt) return JSON.parse(encryptedData);
    
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedData, encryptionKey);
      const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
      return JSON.parse(decryptedData);
    } catch (error) {
      console.error('Erreur de déchiffrement:', error);
      return null;
    }
  }, [encrypt, encryptionKey]);

  // Fonction pour créer un objet avec expiration
  const createStorageObject = useCallback((value: T) => {
    const storageObject = {
      value,
      timestamp: Date.now(),
      expiresAt: expiresIn ? Date.now() + (expiresIn * 60 * 1000) : null
    };
    return storageObject;
  }, [expiresIn]);

  // Fonction pour vérifier si les données ont expiré
  const isExpired = useCallback((storageObject: any): boolean => {
    if (!storageObject.expiresAt) return false;
    return Date.now() > storageObject.expiresAt;
  }, []);

  // État local
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = storageObject.getItem(key);
      if (item) {
        const decryptedItem = decryptData(item);
        if (decryptedItem && !isExpired(decryptedItem)) {
          return decryptedItem.value;
        } else {
          // Données expirées, les supprimer
          storageObject.removeItem(key);
        }
      }
      return initialValue;
    } catch (error) {
      console.error('Erreur lors de la lecture du storage sécurisé:', error);
      return initialValue;
    }
  });

  // Fonction pour sauvegarder une valeur
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      
      const storageObj = createStorageObject(valueToStore);
      const encryptedValue = encryptData(storageObj);
      storageObject.setItem(key, encryptedValue);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde sécurisée:', error);
    }
  }, [key, storedValue, encryptData, createStorageObject, storageObject]);

  // Fonction pour supprimer une valeur
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      storageObject.removeItem(key);
    } catch (error) {
      console.error('Erreur lors de la suppression sécurisée:', error);
    }
  }, [key, initialValue, storageObject]);

  // Fonction pour vérifier si une clé existe
  const hasValue = useCallback((): boolean => {
    try {
      const item = storageObject.getItem(key);
      if (item) {
        const decryptedItem = decryptData(item);
        return decryptedItem && !isExpired(decryptedItem);
      }
      return false;
    } catch (error) {
      return false;
    }
  }, [key, decryptData, isExpired, storageObject]);

  // Nettoyage automatique des données expirées
  useEffect(() => {
    const cleanup = () => {
      try {
        const item = storageObject.getItem(key);
        if (item) {
          const decryptedItem = decryptData(item);
          if (decryptedItem && isExpired(decryptedItem)) {
            removeValue();
          }
        }
      } catch (error) {
        console.error('Erreur lors du nettoyage automatique:', error);
      }
    };

    // Nettoyage immédiat
    cleanup();

    // Nettoyage périodique (toutes les 5 minutes)
    const interval = setInterval(cleanup, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [key, decryptData, isExpired, removeValue, storageObject]);

  return {
    value: storedValue,
    setValue,
    removeValue,
    hasValue,
    isEncrypted: encrypt
  };
};

// Hook spécialisé pour les données sensibles
export const useSensitiveStorage = <T>(key: string, initialValue: T) => {
  return useSecureStorage(key, initialValue, {
    encrypt: true,
    expiresIn: 30, // 30 minutes par défaut
    storage: 'sessionStorage' // Utilise sessionStorage pour plus de sécurité
  });
};

// Hook pour les données temporaires
export const useTemporaryStorage = <T>(key: string, initialValue: T, expiresIn: number = 5) => {
  return useSecureStorage(key, initialValue, {
    encrypt: true,
    expiresIn,
    storage: 'sessionStorage'
  });
};

// Fonction utilitaire pour nettoyer toutes les données sensibles
export const clearAllSensitiveData = () => {
  const keysToRemove = [];
  
  // Nettoyer localStorage
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && (key.includes('sensitive') || key.includes('private') || key.includes('secure'))) {
      keysToRemove.push({ storage: localStorage, key });
    }
  }
  
  // Nettoyer sessionStorage
  for (let i = 0; i < sessionStorage.length; i++) {
    const key = sessionStorage.key(i);
    if (key && (key.includes('sensitive') || key.includes('private') || key.includes('secure'))) {
      keysToRemove.push({ storage: sessionStorage, key });
    }
  }
  
  // Supprimer les clés identifiées
  keysToRemove.forEach(({ storage, key }) => {
    storage.removeItem(key);
  });
};
